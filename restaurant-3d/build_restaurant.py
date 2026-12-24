"""IYANEXT restaurant model, built from the shared floor plan.

Run:  Blender -b --factory-startup -P restaurant-3d/build_restaurant.py -- [render] [glb] [final]
Blender axes: x right, y away from the viewer (plan z = -y), z up. Units are metres.
"""
import json
import math
import os
import random
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector, noise

HERE = os.path.dirname(os.path.abspath(__file__))
CLIENT = os.path.join(HERE, "..", "client")
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["render"]
PLAN = json.load(open(os.path.join(CLIENT, "src", "components", "three", "scenes", "restaurantLayout.json")))
TEX = os.path.join(HERE, "textures")
os.makedirs(TEX, exist_ok=True)
random.seed(4)
STILLS = "render" in ARGS or "final" in ARGS

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
R = PLAN["room"]
HX, HZ, WALL_H = R["w"] / 2, R["d"] / 2, 3.2
rad = math.radians


# ================================================================ textures
def vnoise(w, h, cx, cy, seed):
    rng = np.random.default_rng(seed)
    grid = rng.random((cy + 1, cx + 1))
    grid[-1], grid[:, -1] = grid[0], grid[:, 0]  # tileable
    x, y = np.linspace(0, cx, w, endpoint=False), np.linspace(0, cy, h, endpoint=False)
    xi, yi = x.astype(int), y.astype(int)
    fx, fy = x - xi, (y - yi)[:, None]
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    a, b, c, d = grid[yi][:, xi], grid[yi][:, xi + 1], grid[yi + 1][:, xi], grid[yi + 1][:, xi + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy


def fbm(w, h, cx, cy, seed, octaves=4):
    out, amp, total = np.zeros((h, w)), 1.0, 0.0
    for o in range(octaves):
        out += amp * vnoise(w, h, cx * 2 ** o, cy * 2 ** o, seed + o * 13)
        total += amp
        amp *= 0.5
    return out / total


def save(name, arr, colour=True):
    if arr.ndim == 2:
        arr = np.repeat(arr[..., None], 3, axis=2)
    h, w, _ = arr.shape
    img = bpy.data.images.new(name, w, h, alpha=False)
    rgba = np.ones((h, w, 4), np.float32)
    rgba[..., :3] = np.clip(arr, 0, 1)
    img.pixels.foreach_set(rgba[::-1].ravel())
    img.filepath_raw = os.path.join(TEX, name + ".png")
    img.file_format = "PNG"
    img.save()
    img = bpy.data.images.load(img.filepath_raw)
    if not colour:
        img.colorspace_settings.name = "Non-Color"
    return img


def normal_from(height, strength):
    dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * strength
    dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * strength
    n = np.stack([-dx, dy, np.ones_like(height)], axis=2)
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return n * 0.5 + 0.5


def srgb(hex_colour):
    return np.array([int(hex_colour[i:i + 2], 16) / 255 for i in (0, 2, 4)])


def wood_maps(name, base, rows, size=1024, seed=1, joints=True):
    S = size
    alb, height, rough = np.zeros((S, S, 3)), np.zeros((S, S)), np.zeros((S, S))
    ph = S // rows
    rng = np.random.default_rng(seed)
    for i in range(rows):
        y0, y1 = i * ph, S if i == rows - 1 else (i + 1) * ph
        n = y1 - y0
        warp = fbm(S, n, 3, 1, seed * 7 + i, 3) * 5
        rings = np.sin((np.linspace(0, 5, n)[:, None] + warp) * 2 * np.pi)
        fine = vnoise(S, n, 14, max(2, n // 3), seed * 11 + i) - 0.5
        streak = vnoise(S, n, 3, max(2, n // 2), seed * 17 + i) - 0.5
        tone = 1 + 0.05 * rings + 0.09 * fine + 0.10 * streak + rng.uniform(-0.055, 0.055)
        if joints:
            tone = np.roll(tone, int(rng.integers(0, S)), axis=1)
        alb[y0:y1] = base * tone[..., None]
        height[y0:y1] = 0.5 + 0.08 * fine + 0.03 * rings
        rough[y0:y1] = 0.42 + 0.14 * fine + rng.uniform(-0.04, 0.04)
        if rows > 1:
            height[y0:y0 + 3] = 0
            alb[y0:y0 + 2] *= 0.45
            if joints:
                for j in rng.integers(0, S, size=2):
                    height[y0:y1, j:j + 3] = 0
                    alb[y0:y1, j:j + 2] *= 0.5
    return save(name + "_alb", alb), save(name + "_rgh", rough, False), save(name + "_nrm", normal_from(height, 6), False)


def tile_maps(name, a, b, nx, ny, grout, size=1024, offset=False, bevel=6):
    S = size
    yy, xx = np.mgrid[0:S, 0:S]
    th, tw = S / ny, S / nx
    row = (yy // th).astype(int)
    xo = (xx + (row % 2) * tw / 2) % S if offset else xx
    col = (xo // tw).astype(int)
    edge = np.minimum(np.minimum(xo % tw, tw - xo % tw), np.minimum(yy % th, th - yy % th))
    mask = np.clip(edge / bevel, 0, 1)
    pick = ((row + col) % 2)[..., None]
    var = (np.random.default_rng(5).random((ny, nx + 1))[row % ny, col % (nx + 1)] - 0.5)[..., None] * 0.06
    alb = (a * (1 - pick) + b * pick + var) * mask[..., None] + grout * (1 - mask[..., None])
    return save(name + "_alb", alb), save(name + "_rgh", 0.22 + 0.55 * (1 - mask), False), save(name + "_nrm", normal_from(mask, 3), False)


def make_textures():
    S = 1024
    t = {}
    t["oak"] = wood_maps("oak", srgb("b98c5f"), 8, seed=3)
    t["walnut"] = wood_maps("walnut", srgb("6f4527"), 1, seed=8, joints=False)
    t["teak"] = wood_maps("teak", srgb("8f5f38"), 6, seed=12)
    t["floor_tile"] = tile_maps("floortile", srgb("9a9d9f"), srgb("8e9193"), 4, 4, srgb("5c5f61"))
    t["wall_tile"] = tile_maps("walltile", srgb("f5f4ef"), srgb("f5f4ef"), 6, 12, srgb("c9c8c2"), offset=True, bevel=5)
    # marble: soft clouding plus thin veins
    cloud = fbm(S, S, 3, 3, 21, 5)
    vein = np.abs(fbm(S, S, 2, 2, 31, 5) - 0.5 + 0.12 * (fbm(S, S, 6, 6, 41, 3) - 0.5))
    veins = np.clip(1 - vein / 0.012, 0, 1) ** 2
    marble = srgb("efece6")[None, None] * (0.93 + 0.1 * cloud[..., None]) - veins[..., None] * np.array([0.32, 0.31, 0.29])
    t["marble"] = (save("marble_alb", marble),)
    # stacked stone cladding
    rng = np.random.default_rng(9)
    alb, height = np.zeros((S, S, 3)), np.zeros((S, S))
    y = 0
    while y < S:
        hgt = int(rng.integers(44, 86))
        x = int(rng.integers(-200, 0))
        while x < S:
            wdt = int(rng.integers(150, 420))
            x0, x1, y1 = max(x, 0), min(x + wdt, S), min(y + hgt, S)
            tone = rng.uniform(0.74, 1.12)
            alb[y:y1, x0:x1] = srgb("8d8377") * tone
            height[y:y1, x0:x1] = rng.uniform(0.55, 1.0)
            height[y:y + 4, x0:x1] = 0
            height[y:y1, x0:x0 + 4] = 0
            x += wdt
        y += hgt
    grain = fbm(S, S, 24, 24, 51, 4)
    alb *= (0.8 + 0.4 * grain)[..., None]
    alb[height == 0] *= 0.35
    t["stone"] = (save("stone_alb", alb), save("stone_rgh", 0.85 - 0.15 * grain, False), save("stone_nrm", normal_from(height + 0.25 * grain, 7), False))
    yy, xx = np.mgrid[0:S, 0:S]
    weave = np.sin(xx * 2 * np.pi * 64 / S) * np.sin(yy * 2 * np.pi * 64 / S) + 0.6 * (vnoise(S, S, 128, 128, 61) - 0.5)
    t["fabric_nrm"] = save("fabric_nrm", normal_from(weave, 1.4), False)
    t["plaster_nrm"] = save("plaster_nrm", normal_from(fbm(S, S, 40, 40, 71, 4), 2.2), False)
    streak = vnoise(S, S, 4, 256, 81) * 0.7 + vnoise(S, S, 2, 700, 91) * 0.3
    t["steel_rgh"] = save("steel_rgh", 0.22 + 0.2 * streak, False)
    t["steel_nrm"] = save("steel_nrm", normal_from(streak, 0.5), False)
    g = fbm(S, S, 48, 48, 111, 5)
    lawn = srgb("44692f")[None, None] * (0.7 + 0.6 * g[..., None])
    t["lawn"] = (save("lawn_alb", lawn), save("lawn_rgh", 0.8 + 0.15 * g, False), save("lawn_nrm", normal_from(g, 3), False))
    crust = fbm(S // 4, S // 4, 24, 24, 101, 4)
    t["crumb_nrm"] = save("crumb_nrm", normal_from(crust, 5), False)
    return t


# ================================================================ materials
MATS = {}


def pbr(name, colour="ffffff", rough=0.5, metal=0.0, maps=None, normal=None, normal_strength=1.0, emit=None, emit_strength=1.0,
        transmission=0.0, alpha=1.0, coat=0.0, ior=1.45, sheen=0.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*[c ** 2.2 for c in srgb(colour)], 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["IOR"].default_value = ior
    b.inputs["Sheen Weight"].default_value = sheen
    b.inputs["Transmission Weight"].default_value = transmission
    b.inputs["Alpha"].default_value = alpha
    if emit:
        b.inputs["Emission Color"].default_value = (*[c ** 2.2 for c in srgb(emit)], 1)
        b.inputs["Emission Strength"].default_value = emit_strength

    def image(img):
        n = nt.nodes.new("ShaderNodeTexImage")
        n.image = img
        return n

    if maps:
        nt.links.new(image(maps[0]).outputs["Color"], b.inputs["Base Color"])
        if len(maps) > 1:
            sep = nt.nodes.new("ShaderNodeSeparateColor")
            nt.links.new(image(maps[1]).outputs["Color"], sep.inputs["Color"])
            nt.links.new(sep.outputs["Green"], b.inputs["Roughness"])
        if len(maps) > 2 and normal is None:
            normal = maps[2]
    if normal:
        nm = nt.nodes.new("ShaderNodeNormalMap")
        nm.inputs["Strength"].default_value = normal_strength
        nt.links.new(image(normal).outputs["Color"], nm.inputs["Color"])
        nt.links.new(nm.outputs["Normal"], b.inputs["Normal"])
    MATS[name] = m
    return m


# ================================================================ mesh builder
def P(x, z, y=0.0):
    """Plan position (x, z toward viewer, y up) to a Blender vector."""
    return Vector((x, -z, y))


class Part:
    def __init__(self):
        self.bm = bmesh.new()

    def _take(self, tmp, at=(0, 0, 0), rot=None):
        m = Matrix.Translation(Vector(at))
        if rot:
            m = m @ Matrix.Rotation(rad(rot[2]), 4, "Z") @ Matrix.Rotation(rad(rot[1]), 4, "Y") @ Matrix.Rotation(rad(rot[0]), 4, "X")
        tmp.transform(m)
        me = bpy.data.meshes.new("tmp")
        tmp.to_mesh(me)
        tmp.free()
        self.bm.from_mesh(me)
        bpy.data.meshes.remove(me)
        return self

    def box(self, sx, sy, sz, at, r=0.004, rot=None, seg=2):
        tmp = bmesh.new()
        bmesh.ops.create_cube(tmp, size=1)
        bmesh.ops.scale(tmp, vec=(sx, sy, sz), verts=tmp.verts)
        r = min(r, sx / 2.2, sy / 2.2, sz / 2.2)
        if r > 0.0004:
            bmesh.ops.bevel(tmp, geom=tmp.edges[:], offset=r, segments=seg, profile=0.5, affect="EDGES")
        return self._take(tmp, at, rot)

    def cyl(self, r, h, at, r2=None, seg=24, rot=None, cap=True):
        tmp = bmesh.new()
        bmesh.ops.create_cone(tmp, cap_ends=cap, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
        return self._take(tmp, at, rot)

    def sphere(self, r, at, scale=(1, 1, 1), seg=14, rot=None, bumps=0.0, bump_scale=6.0):
        tmp = bmesh.new()
        bmesh.ops.create_uvsphere(tmp, u_segments=seg, v_segments=max(6, seg // 2 + 2), radius=r)
        if bumps:
            for v in tmp.verts:
                v.co += v.normal * bumps * noise.noise(v.co * bump_scale / r * 0.2 + Vector(at) * 9)
        bmesh.ops.scale(tmp, vec=scale, verts=tmp.verts)
        return self._take(tmp, at, rot)

    def lathe(self, profile, at=(0, 0, 0), steps=32, rot=None, wobble=0.0):
        """Revolve (radius, height) points about Z."""
        tmp = bmesh.new()
        rings = []
        for r, z in profile:
            ring = []
            for i in range(steps):
                a = 2 * math.pi * i / steps
                k = 1 + wobble * math.sin(a * 5 + z * 40)
                ring.append(tmp.verts.new((max(r, 1e-5) * k * math.cos(a), max(r, 1e-5) * k * math.sin(a), z)))
            rings.append(ring)
        for a, b in zip(rings, rings[1:]):
            for i in range(steps):
                j = (i + 1) % steps
                tmp.faces.new((a[i], a[j], b[j], b[i]))
        bmesh.ops.remove_doubles(tmp, verts=tmp.verts, dist=1e-4)
        bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces)
        return self._take(tmp, at, rot)

    def tube(self, pts, r, seg=8, at=(0, 0, 0), rot=None, r_end=None):
        tmp = bmesh.new()
        pts = [Vector(p) for p in pts]
        rings = []
        up = Vector((0, 0, 1))
        for i, p in enumerate(pts):
            tan = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            side = tan.cross(up)
            if side.length < 1e-4:
                side = tan.cross(Vector((1, 0, 0)))
            side.normalize()
            up2 = side.cross(tan).normalized()
            rr = r if r_end is None else r + (r_end - r) * i / (len(pts) - 1)
            rings.append([tmp.verts.new(p + (side * math.cos(2 * math.pi * k / seg) + up2 * math.sin(2 * math.pi * k / seg)) * rr) for k in range(seg)])
        for a, b in zip(rings, rings[1:]):
            for k in range(seg):
                tmp.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
        tmp.faces.new(rings[0][::-1])
        tmp.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces)
        return self._take(tmp, at, rot)

    def torus(self, big, small, at, rot=None, seg=28, mseg=8):
        prof = [(big + small * math.cos(2 * math.pi * k / mseg), small * math.sin(2 * math.pi * k / mseg)) for k in range(mseg + 1)]
        return self.lathe(prof, at, seg, rot)

    def poly(self, outline, depth, at=(0, 0, 0), rot=None, r=0.0):
        """Flat outline in XY extruded up by depth."""
        tmp = bmesh.new()
        face = tmp.faces.new([tmp.verts.new((x, y, 0)) for x, y in outline])
        top = bmesh.ops.extrude_face_region(tmp, geom=[face])
        bmesh.ops.translate(tmp, vec=(0, 0, depth), verts=[v for v in top["geom"] if isinstance(v, bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(tmp, faces=tmp.faces)
        if r:
            bmesh.ops.bevel(tmp, geom=[e for e in tmp.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6], offset=r, segments=2, profile=0.5, affect="EDGES")
        return self._take(tmp, at, rot)

    def obj(self, name, mat, uv=1.0, parent=None, loc=(0, 0, 0), yaw=0.0, smooth=35, uv_swap=False):
        me = bpy.data.meshes.new(name)
        self.bm.to_mesh(me)
        self.bm.free()
        for p in me.polygons:
            p.use_smooth = True
        me.set_sharp_from_angle(angle=rad(smooth))
        layer = me.uv_layers.new(name="UVMap")
        for poly in me.polygons:
            n = poly.normal
            axis = max(range(3), key=lambda i: abs(n[i]))
            a, b = [(1, 2), (0, 2), (0, 1)][axis]
            if uv_swap:
                a, b = b, a
            for li in poly.loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co
                layer.data[li].uv = (co[a] / uv, co[b] / uv)
        me.materials.append(mat)
        ob = bpy.data.objects.new(name, me)
        scene.collection.objects.link(ob)
        ob.parent = parent
        ob.location = loc
        ob.rotation_euler = (0, 0, rad(yaw))
        return ob


def rounded(w, h, r, steps=8):
    pts = []
    for cx, cy, start in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(steps + 1):
            a = rad(start + 90 * i / steps)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def empty(name, loc=(0, 0, 0), yaw=0.0, parent=None):
    ob = bpy.data.objects.new(name, None)
    scene.collection.objects.link(ob)
    ob.parent = parent
    ob.location = loc
    ob.rotation_euler = (0, 0, rad(yaw))
    return ob


def copies(protos, name, loc, yaw=0.0, parent=None):
    """Place linked duplicates (shared mesh data) of prototype objects."""
    root = empty(name, loc, yaw, parent)
    for p in protos:
        ob = bpy.data.objects.new(p.name, p.data)
        scene.collection.objects.link(ob)
        ob.parent = root
        ob.location = p.location
        ob.rotation_euler = p.rotation_euler
    return root


def stash(objs):
    """Prototypes live off-stage and are removed before export."""
    for o in objs:
        o["proto"] = True
    return objs


def screen(name, w, h, mat, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    """Upright rectangle facing -Y with 0..1 UVs, for a display."""
    me = bpy.data.meshes.new(name)
    me.from_pydata([(-w / 2, 0, 0), (w / 2, 0, 0), (w / 2, 0, h), (-w / 2, 0, h)], [], [(0, 1, 2, 3)])
    layer = me.uv_layers.new()
    for i, uv in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]):
        layer.data[i].uv = uv
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    ob.parent = parent
    ob.location = loc
    ob.rotation_euler = [rad(a) for a in rot]
    return ob


def text(body, size, depth, mat, loc, rot=(90, 0, 0), name="text"):
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body
    cu.size = size
    cu.extrude = depth
    cu.align_x = "CENTER"
    cu.bevel_depth = 0.0015
    tmp = bpy.data.objects.new(name, cu)
    scene.collection.objects.link(tmp)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(tmp)
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = [rad(a) for a in rot]
    return ob


# ================================================================ build
T = make_textures()
M = dict(
    floor=pbr("floor_oak", maps=T["oak"], coat=0.25, normal_strength=0.6),
    walnut=pbr("walnut", maps=T["walnut"], coat=0.4, normal_strength=0.35),
    teak=pbr("teak", maps=T["teak"], normal_strength=0.7),
    chair_wood=pbr("chair_wood", "3a2618", 0.4, coat=0.2),
    fabric=pbr("fabric_teal", "2c5f63", 0.92, normal=T["fabric_nrm"], normal_strength=0.9, sheen=0.4),
    fabric_sand=pbr("fabric_sand", "b9a48a", 0.92, normal=T["fabric_nrm"], normal_strength=0.9, sheen=0.4),
    leather=pbr("leather", "8a4f2a", 0.48, normal=T["plaster_nrm"], normal_strength=0.35, coat=0.15),
    linen=pbr("linen", "e9e2d3", 0.95, normal=T["fabric_nrm"], normal_strength=0.7),
    mat=pbr("placemat", "3b4046", 0.9, normal=T["fabric_nrm"], normal_strength=1.0),
    china=pbr("china", "f4f2ec", 0.16, coat=0.5),
    steel=pbr("steel", "c9cdd2", 0.3, 1.0, maps=None, normal=T["steel_nrm"], normal_strength=0.4),
    cutlery=pbr("cutlery", "d9dce0", 0.16, 1.0),
    iron=pbr("iron", "1a1b1e", 0.5, 0.85),
    black=pbr("black_plastic", "121316", 0.38),
    brass=pbr("brass", "b88a45", 0.26, 1.0),
    plaster=pbr("plaster", "ece6da", 0.9, normal=T["plaster_nrm"], normal_strength=0.5),
    stone=pbr("stone", maps=T["stone"], normal_strength=1.2),
    plinth=pbr("plinth", "4a4d52", 0.75, normal=T["plaster_nrm"], normal_strength=0.8),
    floor_tile=pbr("floor_tile", maps=T["floor_tile"]),
    wall_tile=pbr("wall_tile", maps=T["wall_tile"], coat=0.3),
    marble=pbr("marble", rough=0.12, maps=T["marble"], coat=0.4),
    navy=pbr("counter_navy", "16324f", 0.42, coat=0.3),
    glass=pbr("glass", "e8f4f7", 0.02, transmission=1.0, ior=1.5),
    glass_green=pbr("glass_green", "2f6b46", 0.05, transmission=0.9, ior=1.5),
    glass_amber=pbr("glass_amber", "8a4a12", 0.05, transmission=0.9, ior=1.5),
    bulb=pbr("bulb", "ffd9a0", 0.4, emit="ffc27a", emit_strength=14.0),
    heat=pbr("heat_lamp", "ff9a4a", 0.4, emit="ff8a3a", emit_strength=10.0),
    flame=pbr("flame", "3a7bff", 0.4, emit="4a90ff", emit_strength=8.0),
    screen_pos=pbr("screen_pos", "0c1a2e", 0.2, emit="1d5fae", emit_strength=1.6),
    screen_board=pbr("screen_board", "0c1a2e", 0.2, emit="1d5fae", emit_strength=1.6),
    led=pbr("led", "00e8c6", 0.4, emit="00e8c6", emit_strength=4.0),
    leaf=pbr("leaf", "24502a", 0.45, coat=0.4),
    leaf_light=pbr("leaf_light", "3d7434", 0.45, coat=0.4),
    soil=pbr("soil", "2a1c12", 0.95),
    pot=pbr("pot", "d8d2c6", 0.6, normal=T["plaster_nrm"], normal_strength=0.6),
    paper=pbr("paper", "f6f3ea", 0.85),
    chalk=pbr("menu_board", "14171b", 0.7),
    cream=pbr("cream_text", "efe6d2", 0.6),
    # food
    rice=pbr("rice", "f1e6c4", 0.6),
    rice_saffron=pbr("rice_saffron", "e3a23a", 0.6),
    curry=pbr("curry", "a3521a", 0.3, coat=0.5),
    sambar=pbr("sambar", "b8651c", 0.3, coat=0.5),
    chutney=pbr("chutney", "ece7d6", 0.45),
    chutney_green=pbr("chutney_green", "5d8a3a", 0.45),
    meat=pbr("meat", "6b3a1c", 0.55, normal=T["crumb_nrm"], normal_strength=1.0, coat=0.3),
    patty=pbr("patty", "4a2a18", 0.7, normal=T["crumb_nrm"], normal_strength=1.5),
    bun=pbr("bun", "c98a42", 0.45, normal=T["crumb_nrm"], normal_strength=0.4, coat=0.25),
    crust=pbr("crust", "d39a55", 0.65, normal=T["crumb_nrm"], normal_strength=1.2),
    dosa=pbr("dosa", "c88a3c", 0.55, normal=T["crumb_nrm"], normal_strength=1.0),
    idli=pbr("idli", "f3f0e6", 0.7, normal=T["crumb_nrm"], normal_strength=0.5),
    cheese=pbr("cheese", "f0c24a", 0.4, coat=0.3),
    mozzarella=pbr("mozzarella", "f3e6b8", 0.4, normal=T["crumb_nrm"], normal_strength=0.8, coat=0.3),
    tomato=pbr("tomato", "b5281c", 0.3, coat=0.5),
    lettuce=pbr("lettuce", "6da23a", 0.5),
    onion=pbr("fried_onion", "7a4a1e", 0.6),
    olive=pbr("olive", "1c1a18", 0.3, coat=0.4),
    juice=pbr("juice", "f08a1c", 0.1, transmission=0.4),
    cake=pbr("cake", "5a3220", 0.7, normal=T["crumb_nrm"], normal_strength=1.0),
    creamy=pbr("cream", "f6efe2", 0.5),
    berry=pbr("berry", "9a1c2c", 0.25, coat=0.5),
    carrot=pbr("carrot", "e07a1c", 0.5),
    rice_fried=pbr("rice_fried", "d6b06e", 0.55),
    grilled=pbr("grilled", "9a4f1c", 0.45, normal=T["crumb_nrm"], normal_strength=1.2, coat=0.4),
    grill=pbr("grill_mark", "22110a", 0.7),
    pasta=pbr("pasta", "e9cf86", 0.45, coat=0.25),
    pea=pbr("pea", "5f9a3a", 0.5),
    egg=pbr("egg", "f0d468", 0.6),
    sign=pbr("sign_lit", "fff1d6", 0.4, emit="ffd9a0", emit_strength=1.0),
    downlight=pbr("downlight", "fff1d6", 0.4, emit="ffe2b8", emit_strength=1.0),
    sconce=pbr("sconce", "fff1d6", 0.4, emit="ffcf90", emit_strength=1.0),
    lawn=pbr("lawn", maps=T["lawn"]),
    hedge=pbr("hedge", "2a5226", 0.92, normal=T["crumb_nrm"], normal_strength=2.0),
    asphalt=pbr("asphalt", "33363a", 0.9, normal=T["plaster_nrm"], normal_strength=1.0),
    curtain=pbr("curtain", "d8cdbb", 0.95, normal=T["fabric_nrm"], normal_strength=0.8, sheen=0.3),
    art_a=pbr("art_a", "2c5f63", 0.8, normal=T["fabric_nrm"], normal_strength=0.5),
    art_b=pbr("art_b", "c98a42", 0.8, normal=T["fabric_nrm"], normal_strength=0.5),
    art_c=pbr("art_c", "16324f", 0.8, normal=T["fabric_nrm"], normal_strength=0.5),
)


# ---------------------------------------------------------------- architecture
def architecture():
    Part().box(R["w"] + 0.5, R["d"] + 0.5, 0.3, (-0.07, 0.07, -0.17), r=0.03).obj("plinth", M["plinth"], 2.0)
    Part().box(R["w"], R["d"], 0.04, (0, 0, 0), r=0.0).obj("floor", M["floor"], 2.0)
    pa = PLAN["partition"]
    kw, kd = HX - pa["x"], pa["d"]
    Part().box(kw - 0.06, kd, 0.012, P((HX + pa["x"]) / 2 + 0.03, pa["z"], 0.024), r=0.0).obj("kitchen_floor", M["floor_tile"], 1.2)

    # Back wall: plaster, with teak slat panelling behind the bar and tile in the kitchen.
    back = Part()
    back.box(R["w"] + 0.18, 0.18, WALL_H, P(-0.09, -HZ - 0.09, WALL_H / 2), r=0.006)
    back.obj("wall_back", M["plaster"], 2.0)
    Part().box(kw, 0.012, WALL_H - 0.02, P((HX + pa["x"]) / 2, -HZ + 0.006, WALL_H / 2), r=0.0).obj("kitchen_wall_tile", M["wall_tile"], 1.2)
    slats = Part()
    x = -HX + 0.05
    while x < pa["x"] - 0.1:
        slats.box(0.07, 0.03, 1.25, P(x, -HZ + 0.02, 0.625 + 0.02), r=0.006)
        x += 0.1
    slats.box(pa["x"] + HX, 0.012, 1.27, P((pa["x"] - HX) / 2, -HZ + 0.007, 0.655), r=0.0)
    slats.box(pa["x"] + HX, 0.05, 0.04, P((pa["x"] - HX) / 2, -HZ + 0.03, 1.31), r=0.006)
    slats.obj("wall_slats", M["teak"], 1.2, uv_swap=True)

    # Low kitchen partition with a stone cap.
    Part().box(0.14, pa["d"], pa["h"], P(pa["x"], pa["z"], pa["h"] / 2), r=0.004).obj("partition", M["plaster"], 2.0)
    Part().box(0.2, pa["d"] + 0.04, 0.035, P(pa["x"], pa["z"], pa["h"] + 0.0175), r=0.008).obj("partition_cap", M["marble"], 1.4)

    # Storefront along the left side: stone piers, a fascia, glazing in black steel frames.
    door, wins = PLAN["door"], PLAN["windows"]
    bays = [(door - 0.85, door + 0.85, 0.0, 2.45)] + [(z - 0.85, z + 0.85, 0.35, 2.45) for z in wins]
    stone, cursor = Part(), -HZ
    xw = -HX - 0.11
    for z0, z1, y0, y1 in bays:
        stone.box(0.22, z0 - cursor, WALL_H, P(xw, (cursor + z0) / 2, WALL_H / 2), r=0.01)
        if y0 > 0:
            stone.box(0.22, z1 - z0, y0, P(xw, (z0 + z1) / 2, y0 / 2), r=0.01)
        cursor = z1
    stone.box(0.22, HZ - cursor, WALL_H, P(xw, (cursor + HZ) / 2, WALL_H / 2), r=0.01)
    stone.obj("storefront_stone", M["stone"], 1.5)
    fascia = Part()
    for z0, z1, y0, y1 in bays:
        fascia.box(0.2, z1 - z0, WALL_H - y1, P(xw, (z0 + z1) / 2, (WALL_H + y1) / 2), r=0.006)
    fascia.obj("storefront_fascia", M["teak"], 1.2)
    frames, glass = Part(), Part()
    for i, (z0, z1, y0, y1) in enumerate(bays):
        zc, w, h = (z0 + z1) / 2, z1 - z0, y1 - y0
        for zz in (z0 + 0.025, z1 - 0.025):
            frames.box(0.09, 0.05, h, P(xw, zz, y0 + h / 2), r=0.004)
        for yy in (y0 + 0.025, y1 - 0.025, y0 + h * 0.8):
            frames.box(0.09, w, 0.05, P(xw, zc, yy), r=0.004)
        if i:
            frames.box(0.07, 0.035, h, P(xw, zc, y0 + h / 2), r=0.004)
            frames.box(0.26, w + 0.06, 0.035, P(xw + 0.02, zc, y0 - 0.0175), r=0.008)
            glass.box(0.012, w - 0.08, h - 0.08, P(xw, zc, y0 + h / 2), r=0.0)
        else:
            glass.box(0.012, w - 0.08, h * 0.2 - 0.06, P(xw, zc, y0 + h * 0.9), r=0.0)
    frames.obj("storefront_frames", M["iron"])
    glass.obj("storefront_glass", M["glass"])
    # Double glass doors, each a little open, hung on the frame.
    for side in (-1, 1):
        hinge = empty("door_" + ("a" if side < 0 else "b"), P(xw, door + side * 0.8), yaw=side * -38 if STILLS else 0)
        leaf, pane = Part(), Part()
        lw, lh = 0.78, 1.93
        for yy in (0.04, lh - 0.03):
            leaf.box(0.045, lw, 0.07 if yy < 0.1 else 0.05, (0, side * lw / 2, yy + 0.01), r=0.004)
        for zz in (0.02, lw - 0.02):
            leaf.box(0.045, 0.045, lh, (0, side * zz, lh / 2 + 0.01), r=0.004)
        leaf.cyl(0.011, 0.5, (0.05, side * (lw - 0.09), 1.05), seg=12)
        leaf.cyl(0.011, 0.5, (-0.05, side * (lw - 0.09), 1.05), seg=12)
        for hz in (0.83, 1.27):
            leaf.cyl(0.007, 0.1, (0, side * (lw - 0.09), hz), seg=8, rot=(0, 90, 0))
        pane.box(0.01, lw - 0.07, lh - 0.1, (0, side * lw / 2, lh / 2 + 0.02), r=0.0)
        leaf.obj("door_frame", M["iron"], parent=hinge)
        pane.obj("door_glass", M["glass"], parent=hinge)
    Part().box(1.0, 1.5, 0.014, P(-HX + 0.62, door, 0.027), r=0.004).obj("door_mat", M["mat"], 0.3)

    # Timber ceiling beams on steel posts, carrying the lighting tracks.
    beams, steelwork = Part(), Part()
    rows = sorted({t[1] for t in PLAN["tables4"]})
    for z in rows:
        beams.box(HX + 2.85, 0.12, 0.2, P((2.85 - HX) / 2, z, WALL_H - 0.1), r=0.008)
        steelwork.box(0.09, 0.09, WALL_H - 0.2, P(2.8, z, (WALL_H - 0.2) / 2), r=0.006)
        steelwork.box(0.2, 0.2, 0.015, P(2.8, z, 0.027), r=0.004)
    c = PLAN["counter"]
    beams.box(pa["x"] + HX, 0.12, 0.2, P((pa["x"] - HX) / 2, c["z"], WALL_H - 0.1), r=0.008)
    steelwork.box(0.09, 0.09, WALL_H - 0.2 - pa["h"], P(pa["x"], c["z"], (WALL_H - 0.2 + pa["h"]) / 2 + 0.02), r=0.006)
    for z in (rows[0] + rows[1]) / 2, :
        beams.box(0.1, rows[1] - rows[0] - 0.12, 0.14, P(-2.65, z, WALL_H - 0.1), r=0.008)
    beams.obj("ceiling_beams", M["teak"], 1.2)
    steelwork.obj("posts", M["iron"])

    # Outside: paving, planter boxes with hedges, lettering on the fascia.
    Part().box(1.9, R["d"] + 0.5, 0.12, P(-HX - 1.17, 0.07 * -1, -0.08), r=0.01).obj("paving", M["plinth"], 2.0)
    planters, hedge = Part(), Part()
    for z in wins:
        planters.box(0.36, 1.5, 0.42, P(-HX - 0.5, z, 0.19), r=0.012)
        hedge.sphere(0.24, P(-HX - 0.5, z, 0.52), scale=(0.72, 3.0, 0.9), seg=20, bumps=0.07, bump_scale=30)
    planters.obj("planter_boxes", M["iron"])
    hedge.obj("hedges", M["leaf"])
    text("RESTAURANT", 0.26, 0.012, M["sign"], P(-HX - 0.225, door, 2.72), rot=(90, 0, -90), name="sign")


# ---------------------------------------------------------------- furniture prototypes
def chair_proto(pad_mat):
    """Sitter faces -Y (toward the viewer) at yaw 0."""
    wood, pad = Part(), Part()
    for sx in (-0.19, 0.19):
        wood.box(0.034, 0.034, 0.45, (sx, -0.19, 0.225), r=0.008)
        wood.box(0.034, 0.038, 0.88, (sx, 0.2, 0.44), r=0.008, rot=(-5, 0, 0))
        wood.box(0.026, 0.36, 0.045, (sx, 0, 0.405), r=0.006)
    for sy in (-0.19, 0.185):
        wood.box(0.36, 0.026, 0.045, (0, sy, 0.405), r=0.006)
    wood.box(0.36, 0.022, 0.03, (0, 0.2, 0.2), r=0.006)
    pad.box(0.42, 0.42, 0.075, (0, 0, 0.465), r=0.03, seg=3)
    pad.box(0.4, 0.05, 0.3, (0, 0.215, 0.72), r=0.022, seg=3, rot=(-5, 0, 0))
    return stash([wood.obj("chair_frame", M["chair_wood"]), pad.obj("chair_pad", pad_mat, 0.12)])


def setting_proto():
    """One place setting, guest at -Y, origin on the table top."""
    mat, china, steel, glass, linen = Part(), Part(), Part(), Part(), Part()
    mat.poly(rounded(0.42, 0.3, 0.02), 0.003)
    china.lathe([(0, 0.003), (0.07, 0.003), (0.085, 0.006), (0.125, 0.02), (0.13, 0.022), (0.126, 0.026), (0.085, 0.012), (0.07, 0.009), (0, 0.009)], steps=40)
    # fork left, knife and spoon right
    steel.box(0.006, 0.11, 0.003, (-0.165, -0.03, 0.0055), r=0.0012)
    steel.box(0.022, 0.03, 0.003, (-0.165, 0.035, 0.0055), r=0.001)
    for dx in (-0.0075, -0.0025, 0.0025, 0.0075):
        steel.box(0.003, 0.045, 0.0025, (-0.165 + dx, 0.07, 0.0055), r=0.0008)
    steel.box(0.008, 0.1, 0.004, (0.16, -0.035, 0.006), r=0.0015)
    steel.box(0.017, 0.11, 0.002, (0.1615, 0.065, 0.005), r=0.0008)
    steel.box(0.006, 0.1, 0.003, (0.19, -0.035, 0.0055), r=0.0012)
    steel.sphere(0.018, (0.19, 0.04, 0.0065), scale=(1, 1.5, 0.3), seg=10)
    glass.lathe([(0, 0.004), (0.03, 0.004), (0.036, 0.11), (0.0345, 0.11), (0.0285, 0.008), (0, 0.008)], (0.15, 0.17, 0), steps=24)
    linen.box(0.06, 0.15, 0.012, (-0.205, 0.0, 0.009), r=0.004)
    return stash([mat.obj("placemat", M["mat"], 0.06), china.obj("plate", M["china"]), steel.obj("cutlery", M["cutlery"]),
                  glass.obj("tumbler", M["glass"]), linen.obj("napkin", M["linen"], 0.05)])


def table4_proto():
    top, frame = Part(), Part()
    top.poly(rounded(1.2, 0.8, 0.035), 0.04, (0, 0, 0.715), r=0.008)
    frame.box(1.04, 0.022, 0.07, (0, 0.33, 0.68), r=0.004)
    frame.box(1.04, 0.022, 0.07, (0, -0.33, 0.68), r=0.004)
    frame.box(0.022, 0.64, 0.07, (0.52, 0, 0.68), r=0.004)
    frame.box(0.022, 0.64, 0.07, (-0.52, 0, 0.68), r=0.004)
    for sx in (-0.53, 0.53):
        for sy in (-0.33, 0.33):
            frame.cyl(0.019, 0.715, (sx, sy, 0.3575), r2=0.03, seg=14)
    return stash([top.obj("table_top", M["walnut"], 1.2), frame.obj("table_frame", M["chair_wood"])])


def table2_proto():
    top, base = Part(), Part()
    top.lathe([(0, 0.715), (0.39, 0.715), (0.4, 0.722), (0.4, 0.748), (0.39, 0.755), (0, 0.755)], steps=48)
    base.lathe([(0, 0), (0.24, 0), (0.25, 0.012), (0.2, 0.03), (0.06, 0.05), (0.035, 0.1), (0.032, 0.66), (0.09, 0.7), (0.12, 0.715), (0, 0.715)], steps=32)
    return stash([top.obj("table_top", M["walnut"], 0.8), base.obj("table_base", M["iron"])])


def centre_proto():
    bottle, china, leaves = Part(), Part(), Part()
    bottle.lathe([(0, 0.003), (0.034, 0.003), (0.036, 0.02), (0.036, 0.16), (0.016, 0.21), (0.014, 0.255), (0.017, 0.26), (0.011, 0.26), (0.0105, 0.21), (0.031, 0.158), (0.031, 0.01), (0, 0.01)], (0.07, 0.0, 0), steps=24)
    china.lathe([(0, 0), (0.028, 0), (0.036, 0.03), (0.03, 0.07), (0.018, 0.085), (0.02, 0.09), (0, 0.09)], (-0.07, 0.0, 0), steps=24)
    for i in range(7):
        a = i * 0.9
        leaves.sphere(0.02, (-0.07 + 0.03 * math.cos(a), 0.03 * math.sin(a), 0.14 + 0.012 * (i % 3)), scale=(0.5, 1.6, 0.25), seg=8, rot=(20, 0, math.degrees(a)))
    leaves.tube([(-0.07, 0, 0.08), (-0.07, 0, 0.14)], 0.003, 6)
    return stash([bottle.obj("water_bottle", M["glass"]), china.obj("bud_vase", M["china"]), leaves.obj("sprig", M["leaf_light"])])


def stool_proto():
    steel, pad = Part(), Part()
    steel.lathe([(0, 0), (0.2, 0), (0.205, 0.008), (0.19, 0.016), (0.035, 0.03), (0.028, 0.05), (0.028, 0.7), (0.1, 0.71), (0, 0.71)], steps=32)
    steel.torus(0.15, 0.011, (0, 0, 0.27))
    for a in range(3):
        steel.cyl(0.007, 0.13, (0.085 * math.cos(a * 2.094), 0.085 * math.sin(a * 2.094), 0.27), seg=6, rot=(0, 90, math.degrees(a * 2.094)))
    pad.lathe([(0, 0.71), (0.17, 0.71), (0.185, 0.73), (0.18, 0.77), (0.15, 0.785), (0, 0.79)], steps=32)
    return stash([steel.obj("stool_base", M["steel"]), pad.obj("stool_seat", M["leather"], 0.3)])


def pendant_proto(drop):
    cord, shade, bulb = Part(), Part(), Part()
    cord.cyl(0.004, drop, (0, 0, -drop / 2), seg=6)
    cord.cyl(0.03, 0.02, (0, 0, -0.01), seg=16)
    shade.lathe([(0.02, -drop + 0.02), (0.03, -drop), (0.1, -drop - 0.05), (0.19, -drop - 0.17), (0.2, -drop - 0.2), (0.193, -drop - 0.2), (0.183, -drop - 0.168), (0.095, -drop - 0.058), (0.022, -drop - 0.01)], steps=36)
    bulb.sphere(0.045, (0, 0, -drop - 0.12), seg=14)
    return stash([cord.obj("pendant_cord", M["iron"]), shade.obj("pendant_shade", M["brass"]), bulb.obj("pendant_bulb", M["bulb"])])


# ---------------------------------------------------------------- food
def rice_mound(part_a, part_b, at, radius, height, count=170):
    for i in range(count):
        a, u = random.uniform(0, 6.283), random.random() ** 0.6
        r = radius * u
        z = height * (1 - u * u) + 0.004
        (part_a if random.random() < 0.6 else part_b).sphere(0.0026, (at[0] + r * math.cos(a), at[1] + r * math.sin(a), at[2] + z), scale=(1, 3.2, 1), seg=5,
                                                             rot=(random.uniform(-30, 30), 0, random.uniform(0, 180)))


def dishes():
    """Each returns prototype objects, origin at the centre of a plate's well."""
    out = {}
    # biryani
    rice, saffron, meat, onion, herb = Part(), Part(), Part(), Part(), Part()
    rice.sphere(0.075, (0, 0, 0.012), scale=(1, 1, 0.42), seg=16, bumps=0.01, bump_scale=40)
    rice_mound(rice, saffron, (0, 0, 0.012), 0.072, 0.03)
    for i in range(4):
        a = i * 1.7 + 0.4
        meat.sphere(0.022, (0.04 * math.cos(a), 0.04 * math.sin(a), 0.04), scale=(1.3, 0.9, 0.75), seg=10, bumps=0.006, bump_scale=60, rot=(0, 0, a * 50))
    for i in range(16):
        a = random.uniform(0, 6.283)
        r = random.uniform(0, 0.06)
        onion.tube([(r * math.cos(a), r * math.sin(a), 0.046), (r * math.cos(a) + 0.012, r * math.sin(a) + 0.006, 0.05), (r * math.cos(a) + 0.02, r * math.sin(a), 0.045)], 0.0016, 4)
    for i in range(5):
        a = i * 1.3
        herb.sphere(0.01, (0.035 * math.cos(a), 0.035 * math.sin(a), 0.05), scale=(1, 1.7, 0.2), seg=8, rot=(15, 0, a * 57))
    out["biryani"] = stash([rice.obj("biryani_rice", M["rice"]), saffron.obj("biryani_saffron", M["rice_saffron"]), meat.obj("biryani_chicken", M["meat"], 0.05),
                            onion.obj("biryani_onion", M["onion"]), herb.obj("biryani_mint", M["leaf_light"])])
    # pizza
    crust, cheese, top, basil, olive = Part(), Part(), Part(), Part(), Part()
    crust.lathe([(0, 0.008), (0.095, 0.008), (0.112, 0.012), (0.118, 0.022), (0.112, 0.03), (0.1, 0.026), (0.096, 0.02), (0, 0.02)], steps=40, wobble=0.012)
    cheese.lathe([(0, 0.0235), (0.06, 0.024), (0.094, 0.0225), (0.098, 0.02)], steps=36, wobble=0.02)
    for i in range(8):
        a = i * 0.8 + 0.2
        r = 0.035 + 0.035 * (i % 2)
        top.cyl(0.014, 0.003, (r * math.cos(a), r * math.sin(a), 0.026), seg=14)
    for i in range(5):
        a = i * 1.26 + 0.7
        basil.sphere(0.013, (0.05 * math.cos(a), 0.05 * math.sin(a), 0.028), scale=(1, 1.6, 0.18), seg=8, rot=(0, 10, a * 57))
        olive.torus(0.006, 0.003, (0.075 * math.cos(a + 0.5), 0.075 * math.sin(a + 0.5), 0.027), seg=10, mseg=6)
    out["pizza"] = stash([crust.obj("pizza_crust", M["crust"], 0.06), cheese.obj("pizza_cheese", M["mozzarella"], 0.05), top.obj("pizza_pepperoni", M["tomato"]),
                          basil.obj("pizza_basil", M["leaf"]), olive.obj("pizza_olive", M["olive"])])
    # burger with fries
    bun, patty, cheese, lettuce, tomato, fries, seeds = Part(), Part(), Part(), Part(), Part(), Part(), Part()
    cx = -0.03
    bun.lathe([(0, 0.01), (0.046, 0.01), (0.05, 0.018), (0.05, 0.026), (0, 0.027)], (cx, 0, 0), steps=28)
    bun.lathe([(0, 0.062), (0.049, 0.062), (0.052, 0.07), (0.045, 0.09), (0.028, 0.102), (0, 0.106)], (cx, 0, 0), steps=28)
    patty.lathe([(0, 0.033), (0.051, 0.033), (0.054, 0.04), (0.051, 0.048), (0, 0.048)], (cx, 0, 0), steps=28, wobble=0.03)
    cheese.box(0.098, 0.098, 0.003, (cx, 0, 0.05), r=0.001, rot=(0, 0, 45))
    lettuce.lathe([(0, 0.029), (0.045, 0.03), (0.06, 0.033)], (cx, 0, 0), steps=40, wobble=0.07)
    tomato.cyl(0.044, 0.007, (cx, 0, 0.057), seg=24)
    for i in range(22):
        a = random.uniform(0, 6.283)
        r = random.uniform(0, 0.034)
        seeds.sphere(0.0022, (cx + r * math.cos(a), r * math.sin(a), 0.105 - r * r * 13), scale=(1, 1.7, 0.6), seg=5, rot=(0, 0, random.uniform(0, 180)))
    for i in range(11):
        fries.box(0.008, 0.062, 0.008, (0.062 + random.uniform(-0.016, 0.016), random.uniform(-0.03, 0.03), 0.016 + 0.006 * (i % 3)), r=0.0015, rot=(random.uniform(-12, 12), 0, random.uniform(-50, 50)))
    out["burger"] = stash([bun.obj("burger_bun", M["bun"], 0.06), patty.obj("burger_patty", M["patty"], 0.04), cheese.obj("burger_cheese", M["cheese"]),
                           lettuce.obj("burger_lettuce", M["lettuce"]), tomato.obj("burger_tomato", M["tomato"]), seeds.obj("burger_seeds", M["creamy"]), fries.obj("fries", M["cheese"])])
    # dosa with chutneys and sambar
    dosa, bowls, c1, c2, c3 = Part(), Part(), Part(), Part(), Part()
    dosa.cyl(0.03, 0.26, (0.0, -0.02, 0.04), r2=0.021, seg=20, rot=(0, 90, 12))
    for i, (bx, by) in enumerate([(-0.07, 0.065), (0.0, 0.08), (0.07, 0.065)]):
        bowls.lathe([(0, 0.008), (0.018, 0.008), (0.027, 0.028), (0.0255, 0.028), (0.017, 0.011), (0, 0.011)], (bx, by, 0), steps=20)
        (c1, c2, c3)[i].cyl(0.0235, 0.003, (bx, by, 0.0235), seg=18)
    out["dosa"] = stash([dosa.obj("dosa", M["dosa"], 0.05), bowls.obj("katori", M["cutlery"]), c1.obj("chutney_white", M["chutney"]), c2.obj("sambar", M["sambar"]), c3.obj("chutney_green", M["chutney_green"])])
    # idli
    idli, bowls, sam = Part(), Part(), Part()
    for a in (0.5, 2.6, 4.7):
        idli.sphere(0.034, (-0.02 + 0.036 * math.cos(a), -0.01 + 0.036 * math.sin(a), 0.022), scale=(1, 1, 0.42), seg=16)
    bowls.lathe([(0, 0.008), (0.022, 0.008), (0.034, 0.034), (0.032, 0.034), (0.021, 0.011), (0, 0.011)], (0.07, 0.055, 0), steps=22)
    sam.cyl(0.03, 0.003, (0.07, 0.055, 0.028), seg=18)
    out["idli"] = stash([idli.obj("idli", M["idli"], 0.04), bowls.obj("katori", M["cutlery"]), sam.obj("sambar", M["sambar"])])
    # curry meal: rice, curry bowl, flatbread
    rice, saffron, bowls, cur, bread = Part(), Part(), Part(), Part(), Part()
    rice.sphere(0.042, (-0.04, -0.02, 0.012), scale=(1, 1, 0.5), seg=14, bumps=0.006, bump_scale=50)
    rice_mound(rice, saffron, (-0.04, -0.02, 0.012), 0.04, 0.02, 80)
    bowls.lathe([(0, 0.008), (0.026, 0.008), (0.04, 0.04), (0.038, 0.04), (0.025, 0.011), (0, 0.011)], (0.05, 0.035, 0), steps=24)
    cur.cyl(0.036, 0.003, (0.05, 0.035, 0.033), seg=20)
    bread.lathe([(0, 0.009), (0.05, 0.01), (0.053, 0.012)], (0.03, -0.06, 0), steps=24, wobble=0.04)
    out["meal"] = stash([rice.obj("meal_rice", M["rice"]), saffron.obj("meal_rice_b", M["rice"]), bowls.obj("katori", M["cutlery"]), cur.obj("curry", M["curry"]), bread.obj("roti", M["crust"], 0.05)])
    # dessert
    cake, cream, berry = Part(), Part(), Part()
    wedge = [(0.0, -0.045), (0.07, 0.03), (0.045, 0.055), (-0.045, 0.055), (-0.07, 0.03)]
    cake.poly([(0, -0.05), (0.036, 0.04), (-0.036, 0.04)], 0.05, (0, 0, 0.009), r=0.002)
    cream.poly([(0, -0.051), (0.037, 0.041), (-0.037, 0.041)], 0.006, (0, 0, 0.03), r=0.001)
    cream.poly([(0, -0.051), (0.037, 0.041), (-0.037, 0.041)], 0.007, (0, 0, 0.058), r=0.002)
    berry.sphere(0.011, (0, 0.012, 0.072), seg=10)
    berry.sphere(0.008, (0.055, -0.03, 0.017), seg=8)
    berry.sphere(0.008, (0.07, -0.01, 0.017), seg=8)
    out["dessert"] = stash([cake.obj("cake", M["cake"], 0.04), cream.obj("cake_cream", M["creamy"]), berry.obj("berries", M["berry"])])
    def on_mound(radius, height, base=0.016):
        a, u = random.uniform(0, 6.283), random.random() ** 0.6
        return (radius * u * math.cos(a), radius * u * math.sin(a), height * (1 - u * u) + base)

    # fried rice
    fr, veg, pea, egg = Part(), Part(), Part(), Part()
    fr.sphere(0.072, (0, 0, 0.012), scale=(1, 1, 0.45), seg=16, bumps=0.01, bump_scale=40)
    rice_mound(fr, fr, (0, 0, 0.012), 0.07, 0.032, 150)
    for i in range(26):
        veg.box(0.006, 0.006, 0.006, on_mound(0.064, 0.032), r=0.001, rot=(random.uniform(0, 90), random.uniform(0, 90), 0))
    for i in range(20):
        pea.sphere(0.0042, on_mound(0.064, 0.032), seg=6)
    for i in range(12):
        egg.box(0.011, 0.008, 0.004, on_mound(0.06, 0.032), r=0.0015, rot=(0, 0, random.uniform(0, 180)))
    out["friedrice"] = stash([fr.obj("friedrice", M["rice_fried"]), veg.obj("friedrice_carrot", M["carrot"]), pea.obj("friedrice_peas", M["pea"]), egg.obj("friedrice_egg", M["egg"])])
    # grilled chicken
    ch, marks, bone, bed, lemon = Part(), Part(), Part(), Part(), Part()
    for k, (cx, cy, ang) in enumerate([(-0.02, -0.022, 18), (0.012, 0.03, -12)]):
        a = rad(ang)
        ch.sphere(0.03, (cx, cy, 0.04), scale=(1.75, 1.0, 0.85), seg=16, bumps=0.004, bump_scale=60, rot=(0, 0, ang))
        bone.tube([(cx + 0.045 * math.cos(a), cy + 0.045 * math.sin(a), 0.036), (cx + 0.085 * math.cos(a), cy + 0.085 * math.sin(a), 0.03)], 0.005, 8)
        bone.sphere(0.0075, (cx + 0.088 * math.cos(a), cy + 0.088 * math.sin(a), 0.03), seg=8)
        for j in (-0.022, 0.0, 0.022):
            marks.box(0.005, 0.044, 0.003, (cx + j * math.cos(a), cy + j * math.sin(a), 0.0645 - abs(j) * 0.16), r=0.001, rot=(0, 0, ang + 25))
    bed.lathe([(0, 0.012), (0.06, 0.013), (0.085, 0.017)], steps=40, wobble=0.07)
    lemon.sphere(0.02, (0.07, -0.045, 0.024), scale=(1.3, 0.6, 0.6), seg=10, rot=(0, 0, 40))
    out["chicken"] = stash([ch.obj("grilled_chicken", M["grilled"], 0.04), marks.obj("grill_marks", M["grill"]), bone.obj("chicken_bone", M["creamy"]), bed.obj("chicken_lettuce", M["lettuce"]), lemon.obj("lemon", M["cheese"])])
    # pasta
    pa_, sauce, basil = Part(), Part(), Part()
    for i in range(46):
        a0, u = random.uniform(0, 6.283), random.random() ** 0.7
        cx, cy, cz = 0.036 * u * math.cos(a0), 0.036 * u * math.sin(a0), 0.016 + 0.03 * (1 - u) * random.random()
        rr, tx, ty = random.uniform(0.02, 0.042), random.uniform(-0.35, 0.35), random.uniform(-0.35, 0.35)
        pts = []
        for k in range(15):
            a = 2 * math.pi * k / 14
            x, y = rr * math.cos(a), rr * math.sin(a)
            pts.append((cx + x, cy + y, max(0.013, cz + x * tx + y * ty + 0.003 * math.sin(a * 3))))
        pa_.tube(pts, 0.0027, 5)
    sauce.sphere(0.036, (0, 0, 0.046), scale=(1, 1, 0.32), seg=14, bumps=0.008, bump_scale=40)
    for a in (0.4, 2.7):
        basil.sphere(0.013, (0.014 * math.cos(a), 0.014 * math.sin(a), 0.06), scale=(1, 1.6, 0.18), seg=8, rot=(15, 0, a * 57))
    out["pasta"] = stash([pa_.obj("pasta", M["pasta"]), sauce.obj("pasta_sauce", M["tomato"]), basil.obj("pasta_basil", M["leaf"])])
    # juice
    liquid, straw = Part(), Part()
    liquid.lathe([(0, 0.009), (0.028, 0.009), (0.033, 0.092), (0, 0.092)], steps=20)
    straw.cyl(0.003, 0.16, (0.012, 0, 0.09), seg=6, rot=(0, 9, 0))
    out["juice"] = stash([liquid.obj("juice", M["juice"]), straw.obj("straw", M["paper"])])
    return out


def six_seater(x, z, setting, pend, food):
    """The premium six-seater, laid with every dish for the food presentation."""
    top, frame = Part(), Part()
    top.poly(rounded(1.9, 1.0, 0.04), 0.045, (0, 0, 0.71), r=0.008)
    for sy in (-0.42, 0.42):
        frame.box(1.7, 0.022, 0.07, (0, sy, 0.675), r=0.004)
    for sx in (-0.86, 0.86):
        frame.box(0.022, 0.84, 0.07, (sx, 0, 0.675), r=0.004)
        for sy in (-0.42, 0.42):
            frame.cyl(0.021, 0.71, (sx, sy, 0.355), r2=0.032, seg=14)
    root = empty("table6_0", P(x, z))
    top.obj("table_top", M["walnut"], 1.2, parent=root)
    frame.obj("table_frame", M["chair_wood"], parent=root)
    chairs = chair_proto(M["leather"])
    served = {1: ["biryani", "friedrice", "dosa"], -1: ["idli", "meal", "pasta"]}
    for side in (-1, 1):
        for k, o in enumerate((-0.6, 0.0, 0.6)):
            copies(chairs, "chair", (o, side * 0.68, 0), yaw=0 if side > 0 else 180, parent=root)
            copies(setting, "setting", (o, side * 0.3, 0.755), yaw=180 if side > 0 else 0, parent=root)
            dish = empty("dish_" + served[side][k], (o, side * 0.3, 0.766), parent=root)
            copies(food[served[side][k]], "food", (0, 0, 0), yaw=40 * k, parent=dish)
    for o, key in zip((-0.69, -0.23, 0.23, 0.69), ("pizza", "burger", "chicken", "dessert")):
        dish = empty("dish_" + key, (o, 0, 0.755), parent=root)
        copies([setting[1]], "platter", (0, 0, 0), parent=dish)
        copies(food[key], "food", (0, 0, 0.011), parent=dish)
    drink = empty("dish_juice", (0.46, 0.0, 0.755), parent=root)
    copies([setting[3]], "glass", (0, 0, 0), parent=drink).location = (-0.15, -0.17, 0)
    copies(food["juice"], "juice", (0, 0, 0), parent=drink)
    for o in (-0.5, 0.5):
        copies(pend, "pendant", (o, 0, WALL_H - 0.2), parent=root)


# ---------------------------------------------------------------- dining room
def dining():
    chairs = {"fabric": chair_proto(M["fabric"]), "sand": chair_proto(M["fabric_sand"])}
    setting, centre = setting_proto(), centre_proto()
    t4, t2, pend, food = table4_proto(), table2_proto(), pendant_proto(1.05), dishes()
    menu = ["biryani", "pizza", "burger", "dosa", "idli", "meal", "dessert"]
    served = 0
    for i, (x, z) in enumerate(PLAN["tables4"]):
        if i == 5:
            six_seater(x, z, setting, pend, food)
            continue
        root = empty(f"table4_{i}", P(x, z))
        copies(t4, "table", (0, 0, 0), parent=root)
        copies(centre, "centre", (0, 0, 0.755), yaw=20 * i, parent=root)
        for o in (-0.3, 0.3):
            for side in (-1, 1):  # side -1: guest on the viewer side
                copies(chairs["fabric"], "chair", (o, side * 0.58, 0), yaw=0 if side > 0 else 180, parent=root)
                place = copies(setting, "setting", (o, side * 0.22, 0.755), yaw=180 if side > 0 else 0, parent=root)
                if i in (1, 2, 3):
                    copies(food[menu[served % len(menu)]], "dish", (0, 0, 0.011), yaw=30 * served, parent=place)
                    if served % 2 == 0:
                        copies(food["juice"], "drink", (0.15, 0.17, 0), parent=place)
                    served += 1
        copies(pend, "pendant", (0, 0, WALL_H - 0.2), parent=root)
    for i, (x, z) in enumerate(PLAN["tables2"]):
        root = empty(f"table2_{i}", P(x, z))
        copies(t2, "table", (0, 0, 0), parent=root)
        copies(centre, "centre", (0, 0.12, 0.755), yaw=90, parent=root)
        for side in (-1, 1):
            copies(chairs["sand"], "chair", (side * 0.62, 0, 0), yaw=90 * side, parent=root)
            place = copies(setting, "setting", (side * 0.2, 0, 0.755), yaw=90 * side, parent=root)
            place.scale = (0.82, 0.82, 1)
            if i == 0:
                copies(food["dessert" if side < 0 else "pizza"], "dish", (0, 0, 0.011), parent=place)
    # Outdoor tables on the paving.
    for z in (PLAN["windows"][0] + 0.95,):
        root = empty("table_outdoor", P(-HX - 1.35, z))
        copies(t2, "table", (0, 0, 0), parent=root)
        for side in (-1, 1):
            copies(chairs["sand"], "chair", (0, side * 0.62, 0), yaw=0 if side > 0 else 180, parent=root)
    return pend


# ---------------------------------------------------------------- counter
def counter():
    c = PLAN["counter"]
    x0, y0, w, d, h = c["x"], -c["z"], c["w"], c["d"], c["h"]
    body, flutes, top, kick = Part(), Part(), Part(), Part()
    body.box(w, d - 0.06, h - 0.14, (x0, y0 + 0.03, 0.1 + (h - 0.14) / 2), r=0.004)
    n = int(w / 0.06)
    for i in range(n):
        flutes.cyl(0.027, h - 0.16, (x0 - w / 2 + 0.03 + i * (w - 0.06) / (n - 1), y0 - d / 2 + 0.035, 0.1 + (h - 0.16) / 2), seg=10)
    kick.box(w - 0.08, d - 0.12, 0.1, (x0, y0 + 0.02, 0.05), r=0.002)
    top.box(w + 0.14, d + 0.16, 0.04, (x0, y0 - 0.02, h - 0.02), r=0.008)
    top.box(0.04, d + 0.16, h - 0.04, (x0 + w / 2 + 0.05, y0 - 0.02, (h - 0.04) / 2), r=0.008)
    body.obj("counter_body", M["navy"])
    flutes.obj("counter_flutes", M["navy"])
    kick.obj("counter_kick", M["black"])
    top.obj("counter_top", M["marble"], 1.4)

    # POS: staff screen turned a little toward the room, customer display, printer, card reader, cash drawer.
    px, py = PLAN["pos"][0], -PLAN["pos"][1]
    pos = empty("pos", (px, py, h), yaw=-28)
    dev = Part()
    dev.box(0.2, 0.16, 0.012, (0, 0.02, 0.006), r=0.004)
    dev.box(0.05, 0.03, 0.19, (0, 0.04, 0.1), r=0.006, rot=(14, 0, 0))
    dev.box(0.42, 0.022, 0.28, (0, 0.0, 0.29), r=0.008, rot=(14, 0, 0))
    dev.box(0.2, 0.014, 0.1, (0, 0.085, 0.26), r=0.004, rot=(-12, 0, 0))
    dev.box(0.38, 0.36, 0.09, (0.0, 0.02, -0.105), r=0.006)
    dev.obj("pos_body", M["black"], parent=pos)
    screen("screen_pos", 0.39, 0.25, M["screen_pos"], parent=pos, loc=(0, -0.0115 - 0.035, 0.168), rot=(14, 0, 0))
    screen("screen_customer", 0.18, 0.085, M["screen_pos"], parent=pos, loc=(0, 0.093, 0.218), rot=(-12, 0, 180))
    Part().box(0.3, 0.012, 0.06, (0, -0.165, -0.105), r=0.003).obj("cash_drawer_front", M["steel"], parent=pos)
    pr = Part()
    pr.box(0.14, 0.19, 0.12, (0.34, 0.02, 0.06), r=0.014)
    pr.box(0.1, 0.012, 0.004, (0.34, -0.04, 0.121), r=0.001)
    pr.obj("receipt_printer", M["black"], parent=pos)
    paper = Part()
    paper.box(0.078, 0.001, 0.07, (0.34, -0.04, 0.155), r=0.0, rot=(-8, 0, 0))
    paper.obj("receipt", M["paper"], parent=pos)
    card = Part()
    card.box(0.075, 0.15, 0.03, (-0.32, -0.05, 0.03), r=0.008, rot=(18, 0, 0))
    card.obj("card_reader", M["black"], parent=pos)
    screen("screen_card", 0.06, 0.055, M["screen_pos"], parent=pos, loc=(-0.32, -0.085, 0.052), rot=(-72, 0, 0))

    sc = Part()
    sc.cyl(0.045, 0.012, (-0.17, -0.2, 0.006), seg=18)
    sc.tube([(-0.17, -0.2, 0.01), (-0.17, -0.185, 0.09), (-0.17, -0.2, 0.13)], 0.011, 8)
    sc.box(0.06, 0.1, 0.05, (-0.17, -0.215, 0.15), r=0.014, rot=(-25, 0, 0))
    sc.obj("barcode_scanner", M["black"], parent=pos)

    # Espresso machine.
    ex, ey = PLAN["coffee"][0], -PLAN["coffee"][1]
    esp = empty("espresso", (ex, ey, h))
    s, k, cups = Part(), Part(), Part()
    s.box(0.62, 0.44, 0.1, (0, 0.03, 0.05), r=0.012)
    s.box(0.62, 0.3, 0.3, (0, 0.1, 0.25), r=0.014)
    s.box(0.64, 0.46, 0.035, (0, 0.03, 0.415), r=0.01)
    for gx in (-0.15, 0.15):
        s.cyl(0.035, 0.05, (gx, -0.1, 0.305), seg=18)
        k.cyl(0.032, 0.025, (gx, -0.1, 0.268), seg=18)
        k.cyl(0.011, 0.13, (gx, -0.18, 0.262), seg=10, rot=(86, 0, 0))
        cups.lathe([(0, 0.105), (0.02, 0.105), (0.03, 0.15), (0.028, 0.15), (0.019, 0.108), (0, 0.108)], (gx, -0.1, 0), steps=18)
    s.tube([(0.27, -0.06, 0.33), (0.3, -0.13, 0.3), (0.3, -0.15, 0.17)], 0.006, 8)
    k.box(0.56, 0.2, 0.012, (0, -0.1, 0.103), r=0.003)
    for i in range(6):
        cups.lathe([(0, 0.433), (0.022, 0.433), (0.032, 0.483), (0.03, 0.483), (0.02, 0.436), (0, 0.436)], (-0.22 + i * 0.088, 0.06, 0), steps=18)
    s.obj("espresso_body", M["steel"], parent=esp)
    k.obj("espresso_black", M["black"], parent=esp)
    cups.obj("espresso_cups", M["china"], parent=esp)

    # Pastry case.
    cx, cy = PLAN["pastry"][0], -PLAN["pastry"][1]
    case = empty("pastry_case", (cx, cy, h))
    fr, gl, tr, bake, cake, cr = Part(), Part(), Part(), Part(), Part(), Part()
    fr.box(0.96, 0.5, 0.03, (0, 0, 0.015), r=0.006)
    fr.box(0.96, 0.5, 0.02, (0, 0, 0.43), r=0.006)
    for sx in (-0.47, 0.47):
        for sy in (-0.24, 0.24):
            fr.box(0.018, 0.018, 0.4, (sx, sy, 0.23), r=0.003)
    gl.box(0.93, 0.008, 0.39, (0, -0.24, 0.225), r=0)
    gl.box(0.008, 0.47, 0.39, (-0.47, 0, 0.225), r=0)
    gl.box(0.008, 0.47, 0.39, (0.47, 0, 0.225), r=0)
    gl.box(0.9, 0.44, 0.006, (0, 0, 0.23), r=0)
    for j, zz in enumerate((0.034, 0.236)):
        tr.box(0.86, 0.38, 0.006, (0, 0, zz), r=0.002)
        for i in range(5):
            bx = -0.34 + i * 0.17
            if j == 0:
                bake.torus(0.03, 0.02, (bx, -0.05, zz + 0.022), rot=(0, 0, 30 * i), seg=16, mseg=8)
                bake.sphere(0.035, (bx, 0.09, zz + 0.025), scale=(1.5, 0.8, 0.7), seg=12, bumps=0.004, bump_scale=70)
            else:
                cake.cyl(0.035, 0.045, (bx, 0.0, zz + 0.026), seg=18)
                cr.cyl(0.036, 0.008, (bx, 0.0, zz + 0.052), seg=18)
                cr.sphere(0.009, (bx, 0.0, zz + 0.062), seg=8)
    fr.obj("case_frame", M["iron"], parent=case)
    gl.obj("case_glass", M["glass"], parent=case)
    tr.obj("case_trays", M["cutlery"], parent=case)
    bake.obj("pastries", M["bun"], 0.05, parent=case)
    cake.obj("cakes", M["cake"], 0.04, parent=case)
    cr.obj("cake_tops", M["creamy"], parent=case)

    for i, (x, z) in enumerate(PLAN["stools"]):
        copies(stool, f"stool_{i}", P(x, z))
    for i, x in enumerate(PLAN["counterLamps"]):
        copies(counter_pendant, f"counter_pendant_{i}", P(x, c["z"] - 0.0, WALL_H - 0.2))

    # Back bar: two shelves on brass brackets with bottles and glasses, and the menu board.
    sh = PLAN["shelf"]
    shelf, brackets = Part(), Part()
    bottles = {"glass_green": Part(), "glass_amber": Part(), "glass": Part()}
    for yy in (1.5, 1.95):
        shelf.box(sh["w"], 0.26, 0.035, P(sh["x"], sh["z"] + 0.02, yy), r=0.006)
        for k in range(6):
            bx = sh["x"] - sh["w"] / 2 + 0.2 + k * (sh["w"] - 0.4) / 5
            brackets.box(0.02, 0.24, 0.02, P(bx, sh["z"] + 0.02, yy - 0.027), r=0.003)
            brackets.box(0.02, 0.02, 0.2, P(bx, sh["z"] - 0.09, yy - 0.12), r=0.003)
        x = -sh["w"] / 2 + 0.2
        while x < sh["w"] / 2 - 0.15:
            kind = random.choice(list(bottles))
            hh, rr = random.uniform(0.2, 0.3), random.uniform(0.03, 0.04)
            if kind == "glass" and random.random() < 0.6:
                for j in range(3):
                    bottles[kind].lathe([(0, 0.003), (0.03, 0.003), (0.035, 0.1), (0.033, 0.1), (0.028, 0.008), (0, 0.008)], P(sh["x"] + x + j * 0.085, sh["z"] + 0.02, yy + 0.0175), steps=16)
                x += 0.3
                continue
            bottles[kind].lathe([(0, 0.003), (rr, 0.003), (rr, hh * 0.62), (0.013, hh * 0.85), (0.012, hh), (0.015, hh + 0.005), (0, hh + 0.005)], P(sh["x"] + x, sh["z"] + 0.02, yy + 0.0175), steps=16)
            x += random.uniform(0.11, 0.17)
    shelf.obj("bar_shelves", M["walnut"], 1.2)
    brackets.obj("bar_brackets", M["brass"])
    for name, part in bottles.items():
        part.obj("bar_" + name, M[name])
    Part().box(2.6, 0.03, 0.85, P(sh["x"], -HZ + 0.02, 2.62), r=0.006).obj("menu_board", M["chalk"])
    Part().box(2.68, 0.022, 0.93, P(sh["x"], -HZ + 0.014, 2.62), r=0.01).obj("menu_frame", M["brass"])
    text("MENU", 0.17, 0.004, M["cream"], P(sh["x"], -HZ + 0.037, 2.83), name="menu_title")
    lines = Part()
    for col in range(3):
        for row in range(5):
            lx = sh["x"] - 0.95 + col * 0.85
            lines.box(random.uniform(0.3, 0.5), 0.004, 0.026, P(lx + 0.2, -HZ + 0.037, 2.7 - row * 0.085), r=0)
            lines.box(0.07, 0.004, 0.026, P(lx + 0.62, -HZ + 0.037, 2.7 - row * 0.085), r=0)
    lines.obj("menu_lines", M["cream"])


# ---------------------------------------------------------------- kitchen
def kitchen():
    p = PLAN["pass"]
    px, py = p["x"], -p["z"]
    body, top, lamps = Part(), Part(), Part()
    body.box(p["w"], p["d"], p["h"] - 0.14, (px, py, 0.1 + (p["h"] - 0.14) / 2), r=0.006)
    body.box(p["w"] - 0.1, p["d"] - 0.1, 0.1, (px, py, 0.05), r=0.002)
    top.box(p["w"] + 0.06, p["d"] + 0.12, 0.04, (px, py, p["h"] - 0.02), r=0.008)
    for k in (-1, 0, 1):
        top.cyl(0.016, 0.52, (px + k * (p["w"] / 2 - 0.1), py + 0.2, p["h"] + 0.26), seg=12)
    top.box(p["w"], 0.3, 0.025, (px, py + 0.12, p["h"] + 0.53), r=0.006)
    for k in (-1.1, 0.0, 1.1):
        top.lathe([(0.02, 0.0), (0.03, -0.02), (0.09, -0.09), (0.095, -0.1)], (px + k, py + 0.05, p["h"] + 0.51), steps=24)
        lamps.sphere(0.035, (px + k, py + 0.05, p["h"] + 0.435), seg=12)
    clad = Part()
    n = int(p["w"] / 0.1)
    for i in range(n):
        clad.box(0.07, 0.025, p["h"] - 0.2, (px - p["w"] / 2 + 0.05 + i * (p["w"] - 0.1) / (n - 1), py - p["d"] / 2 - 0.014, 0.1 + (p["h"] - 0.2) / 2), r=0.006)
    clad.box(p["w"], 0.01, p["h"] - 0.18, (px, py - p["d"] / 2 - 0.004, 0.1 + (p["h"] - 0.18) / 2), r=0.0)
    clad.obj("pass_cladding", M["teak"], 1.2, uv_swap=True)
    body.obj("pass_body", M["steel"], 1.0)
    top.obj("pass_top", M["steel"], 1.0)
    lamps.obj("heat_lamps", M["heat"])
    bell = Part()
    bell.lathe([(0, 0), (0.05, 0), (0.05, 0.008), (0.045, 0.012), (0.04, 0.035), (0.02, 0.05), (0.008, 0.055), (0.008, 0.07), (0, 0.07)], (px + 1.6, py - 0.1, p["h"]), steps=24)
    bell.obj("bell", M["brass"])

    # Range: six burners with cast-iron grates, oven doors, knobs, splash back.
    rx, ry = PLAN["range"][0], -PLAN["range"][1]
    st, dk, fl = Part(), Part(), Part()
    st.box(1.15, 0.78, 0.82, (rx, ry, 0.47), r=0.008)
    st.box(1.15, 0.03, 0.32, (rx, ry + 0.375, 1.06), r=0.006)
    st.cyl(0.014, 0.95, (rx, ry - 0.435, 0.72), seg=10, rot=(0, 90, 0))
    for sx in (-0.5, 0.5):
        for sy in (-0.3, 0.3):
            st.cyl(0.025, 0.07, (rx + sx, ry + sy, 0.035), seg=10)
        st.cyl(0.008, 0.05, (rx + sx * 0.9, ry - 0.41, 0.72), seg=6, rot=(90, 0, 0))
    dk.box(1.1, 0.72, 0.015, (rx, ry, 0.885), r=0.003)
    for i in range(3):
        for j in range(2):
            bx, by = rx - 0.36 + i * 0.36, ry - 0.17 + j * 0.34
            dk.torus(0.075, 0.009, (bx, by, 0.9), seg=20, mseg=6)
            dk.cyl(0.03, 0.012, (bx, by, 0.897), seg=12)
            for a in range(4):
                dk.box(0.14, 0.012, 0.012, (bx + 0.055 * math.cos(a * 1.5708 + 0.785), by + 0.055 * math.sin(a * 1.5708 + 0.785), 0.912), r=0.002, rot=(0, 0, a * 90 + 45))
            if (i, j) in ((0, 1), (2, 0)):
                fl.torus(0.05, 0.006, (bx, by, 0.905), seg=18, mseg=5)
    for k in range(6):
        dk.cyl(0.02, 0.025, (rx - 0.45 + k * 0.18, ry - 0.4, 0.82), seg=14, rot=(90, 0, 0))
    for sx in (-0.28, 0.28):
        dk.box(0.5, 0.008, 0.42, (rx + sx, ry - 0.392, 0.4), r=0.004)
    st.obj("range_body", M["steel"], 1.0)
    dk.obj("range_dark", M["iron"])
    fl.obj("range_flames", M["flame"])
    pots = Part()
    bx, by = rx - 0.36, ry + 0.17
    pots.lathe([(0, 0.92), (0.125, 0.92), (0.13, 0.925), (0.13, 1.13), (0.135, 1.135), (0.125, 1.135), (0.122, 0.928), (0, 0.928)], (bx, by, 0), steps=32)
    for sx in (-1, 1):
        pots.torus(0.022, 0.005, (bx + sx * 0.14, by, 1.09), rot=(90, 0, 0), seg=12, mseg=6)
    bx, by = rx + 0.36, ry - 0.17
    pots.lathe([(0, 0.92), (0.1, 0.92), (0.135, 0.965), (0.13, 0.965), (0.098, 0.926), (0, 0.926)], (bx, by, 0), steps=32)
    pots.box(0.2, 0.022, 0.012, (bx + 0.23, by, 0.965), r=0.004)
    pots.obj("pots", M["cutlery"])
    stew = Part()
    stew.cyl(0.12, 0.004, (rx - 0.36, ry + 0.17, 1.09), seg=24)
    stew.obj("stew", M["curry"])
    veg = Part()
    for i in range(9):
        veg.sphere(0.014, (rx + 0.36 + random.uniform(-0.06, 0.06), ry - 0.17 + random.uniform(-0.06, 0.06), 0.94), scale=(1.4, 1, 0.6), seg=6)
    veg.obj("pan_veg", M["carrot"])

    # Griddle and fryer station.
    fx, fy = PLAN["fryer"][0], -PLAN["fryer"][1]
    st, dk, fd = Part(), Part(), Part()
    st.box(1.05, 0.78, 0.82, (fx, fy, 0.47), r=0.008)
    st.box(1.05, 0.03, 0.26, (fx, fy + 0.375, 1.03), r=0.006)
    for sx in (-0.52, 0.02):
        st.box(0.02, 0.6, 0.08, (fx + sx, fy + 0.02, 0.93), r=0.003)
    st.box(0.56, 0.02, 0.08, (fx - 0.25, fy + 0.3, 0.93), r=0.003)
    dk.box(0.52, 0.6, 0.02, (fx - 0.25, fy + 0.02, 0.895), r=0.003)
    dk.box(0.4, 0.5, 0.01, (fx + 0.28, fy + 0.02, 0.885), r=0.002)
    for sx in (0.19, 0.37):
        st.box(0.15, 0.36, 0.1, (fx + sx, fy + 0.02, 0.9), r=0.006)
        st.box(0.02, 0.2, 0.014, (fx + sx, fy - 0.28, 0.96), r=0.004)
    for sx in (-0.5, 0.5):
        for sy in (-0.3, 0.3):
            st.cyl(0.025, 0.07, (fx + sx, fy + sy, 0.035), seg=10)
    for i, (ax, ay) in enumerate([(-0.38, -0.1), (-0.22, -0.14), (-0.3, 0.12), (-0.12, 0.08)]):
        fd.lathe([(0, 0.905), (0.045, 0.905), (0.05, 0.914), (0.045, 0.924), (0, 0.926)], (fx + ax, fy + ay, 0), steps=18, wobble=0.03)
    st.obj("griddle_body", M["steel"], 1.0)
    dk.obj("griddle_plate", M["iron"])
    fd.obj("griddle_patties", M["patty"], 0.04)

    # Dishwashing: double sink, gooseneck tap, rack of plates.
    sx_, sy_ = PLAN["sink"][0], -PLAN["sink"][1]
    st, dk, ch = Part(), Part(), Part()
    st.box(1.05, 0.72, 0.04, (sx_, sy_, 0.88), r=0.008)
    st.box(1.05, 0.03, 0.3, (sx_, sy_ + 0.345, 1.03), r=0.006)
    st.box(1.0, 0.66, 0.02, (sx_, sy_, 0.22), r=0.004)
    for a in (-0.49, 0.49):
        for b in (-0.32, 0.32):
            st.cyl(0.02, 0.86, (sx_ + a, sy_ + b, 0.43), seg=10)
    for a in (-0.25, 0.25):
        st.box(0.42, 0.44, 0.24, (sx_ + a, sy_ - 0.04, 0.775), r=0.03)
        dk.box(0.38, 0.4, 0.004, (sx_ + a, sy_ - 0.04, 0.9005), r=0.0)
    st.tube([(sx_, sy_ + 0.26, 0.9), (sx_, sy_ + 0.26, 1.2), (sx_, sy_ + 0.2, 1.28), (sx_, sy_ + 0.1, 1.24), (sx_, sy_ + 0.08, 1.16)], 0.013, 10)
    st.box(0.05, 0.012, 0.012, (sx_ + 0.07, sy_ + 0.26, 0.96), r=0.003)
    for i in range(7):
        ch.lathe([(0, 0), (0.07, 0), (0.115, 0.014), (0.11, 0.018), (0.07, 0.006), (0, 0.006)], (sx_ - 0.36 + i * 0.045, sy_ - 0.02, 0.36), steps=24, rot=(0, 80, 0))
    st.obj("sink_station", M["steel"], 1.0)
    dk.obj("sink_basins", M["iron"])
    ch.obj("sink_plates", M["china"])

    # Refrigerator.
    gx, gy = PLAN["fridge"][0], -PLAN["fridge"][1]
    st, dk = Part(), Part()
    st.box(0.84, 0.74, 1.98, (gx, gy + 0.02, 1.05), r=0.012)
    for sx in (-0.21, 0.21):
        st.box(0.405, 0.035, 1.6, (gx + sx, gy - 0.365, 1.2), r=0.01)
        st.box(0.022, 0.03, 0.6, (gx + sx * 0.25, gy - 0.4, 1.25), r=0.008)
    dk.box(0.8, 0.02, 0.24, (gx, gy - 0.36, 0.22), r=0.004)
    for i in range(7):
        dk.box(0.7, 0.012, 0.01, (gx, gy - 0.372, 0.13 + i * 0.03), r=0.0)
    for sx in (-0.36, 0.36):
        for sy in (-0.28, 0.3):
            dk.cyl(0.03, 0.06, (gx + sx, gy + sy, 0.03), seg=10)
    st.obj("fridge", M["steel"], 1.0)
    dk.obj("fridge_dark", M["black"])
    Part().box(0.1, 0.004, 0.04, (gx + 0.21, gy - 0.384, 1.85), r=0.0).obj("fridge_display", M["led"])

    # Prep island with undershelf, boards, knives, produce and containers.
    ix, iy = PLAN["island"][0], -PLAN["island"][1]
    st, wood, bowl, grn, red, org, cont = Part(), Part(), Part(), Part(), Part(), Part(), Part()
    st.box(1.85, 0.74, 0.04, (ix, iy, 0.88), r=0.008)
    st.box(1.75, 0.64, 0.02, (ix, iy, 0.26), r=0.004)
    for a in (-0.88, 0.88):
        for b in (-0.33, 0.33):
            st.cyl(0.02, 0.86, (ix + a, iy + b, 0.43), seg=10)
            st.cyl(0.028, 0.03, (ix + a, iy + b, 0.015), seg=10)
    wood.box(0.46, 0.3, 0.03, (ix - 0.45, iy - 0.05, 0.915), r=0.006)
    st.box(0.035, 0.2, 0.002, (ix - 0.3, iy - 0.05, 0.932), r=0.0, rot=(0, 0, 20))
    bowl.lathe([(0, 0.9), (0.07, 0.9), (0.15, 0.99), (0.147, 0.99), (0.068, 0.904), (0, 0.904)], (ix + 0.3, iy + 0.05, 0), steps=32)
    for i in range(14):
        grn.sphere(0.03, (ix + 0.3 + random.uniform(-0.08, 0.08), iy + 0.05 + random.uniform(-0.08, 0.08), 0.96 + random.uniform(0, 0.02)), scale=(1.4, 1, 0.3), seg=8, rot=(random.uniform(-30, 30), random.uniform(-30, 30), random.uniform(0, 180)))
    for i, (a, b) in enumerate([(-0.55, -0.1), (-0.47, 0.0), (-0.38, -0.12)]):
        red.sphere(0.034, (ix + a, iy + b, 0.963), scale=(1, 1, 0.85), seg=14)
    for i in range(3):
        org.cyl(0.014, 0.16, (ix - 0.5 + i * 0.03, iy + 0.06, 0.945 + 0.002 * i), r2=0.004, seg=8, rot=(90, 0, 70 + i * 6))
    for i in range(4):
        cont.box(0.26, 0.3, 0.12, (ix + 0.72, iy - 0.15 + 0.0, 0.33), r=0.012) if i == 0 else cont.box(0.3, 0.26, 0.16, (ix - 0.6 + i * 0.36, iy, 0.35), r=0.014)
    for i in range(3):
        cont.lathe([(0, 0.9), (0.045, 0.9), (0.05, 0.99), (0.047, 0.99), (0.043, 0.904), (0, 0.904)], (ix + 0.62 + i * 0.105, iy - 0.2, 0), steps=18)
    st.obj("island", M["steel"], 1.0)
    wood.obj("chopping_board", M["teak"], 0.5)
    bowl.obj("mixing_bowl", M["cutlery"])
    grn.obj("salad", M["lettuce"])
    red.obj("tomatoes", M["tomato"])
    org.obj("carrots", M["carrot"])
    cont.obj("containers", M["cutlery"])

    # Canopy hood with filters, duct and a utensil rail.
    hd = PLAN["hood"]
    hx, hy = hd["x"], -hd["z"]
    st, dk = Part(), Part()
    w2, d2 = hd["w"] / 2, 0.45
    canopy = bmesh.new()
    vs = [canopy.verts.new(v) for v in [(-w2, -d2, 0), (w2, -d2, 0), (w2, d2, 0), (-w2, d2, 0), (-w2 + 0.25, -0.05, 0.42), (w2 - 0.25, -0.05, 0.42), (w2 - 0.25, d2, 0.42), (-w2 + 0.25, d2, 0.42)]]
    for f in [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)]:
        canopy.faces.new([vs[i] for i in f])
    bmesh.ops.recalc_face_normals(canopy, faces=canopy.faces)
    bmesh.ops.bevel(canopy, geom=canopy.edges[:], offset=0.008, segments=2, profile=0.5, affect="EDGES")
    st._take(canopy, (hx, hy, 2.05))
    st.box(hd["w"], 0.9, 0.1, (hx, hy, 2.0), r=0.008)
    st.box(0.6, 0.45, 0.8, (hx, hy + 0.2, 2.85), r=0.01)
    for i in range(5):
        dk.box(0.4, 0.5, 0.012, (hx - 0.9 + i * 0.45, hy - 0.05, 1.955), r=0.003)
    st.cyl(0.008, hd["w"] - 0.3, (hx, hy + 0.36, 1.62), seg=8, rot=(0, 90, 0))
    for i in range(5):
        st.tube([(hx - 0.8 + i * 0.4, hy + 0.35, 1.62), (hx - 0.8 + i * 0.4, hy + 0.35, 1.36)], 0.005, 6)
        st.sphere(0.035, (hx - 0.8 + i * 0.4, hy + 0.35, 1.33), scale=(1, 0.35, 1.2) if i % 2 else (1, 0.6, 0.6), seg=10)
    st.obj("hood", M["steel"], 1.0)
    dk.obj("hood_filters", M["iron"])

    # Kitchen board.
    b = PLAN["board"]
    fr = Part()
    fr.box(b["w"] + 0.07, 0.04, b["h"] + 0.07, P(b["x"], b["z"] + 0.0, b["y"]), r=0.01)
    fr.box(0.2, 0.05, 0.1, P(b["x"], b["z"] - 0.02, b["y"] - 0.2), r=0.01)
    fr.obj("board_frame", M["black"])
    screen("screen_board", b["w"], b["h"], M["screen_board"], loc=P(b["x"], b["z"] + 0.0215, b["y"] - b["h"] / 2))

    # Plated dishes waiting on the pass.
    setting_plate = Part().lathe([(0, 0.003), (0.07, 0.003), (0.085, 0.006), (0.125, 0.02), (0.13, 0.022), (0.126, 0.026), (0.085, 0.012), (0.07, 0.009), (0, 0.009)], steps=40)
    plate = stash([setting_plate.obj("plate", M["china"])])
    for i, (dx, dish) in enumerate([(-1.3, "biryani"), (-0.75, "burger"), (0.35, "dosa"), (0.9, "meal")]):
        root = empty(f"pass_plate_{i}", (px + dx, py - 0.12, p["h"]), yaw=25 * i)
        copies(plate, "plate", (0, 0, 0), parent=root)
        copies(FOOD[dish], "dish", (0, 0, 0.011), parent=root)


def plants():
    pot, soil, stem, lf, lf2 = Part(), Part(), Part(), Part(), Part()
    pot.lathe([(0, 0), (0.17, 0), (0.19, 0.02), (0.24, 0.44), (0.25, 0.47), (0.235, 0.48), (0.22, 0.46), (0, 0.46)], steps=36)
    soil.cyl(0.222, 0.01, (0, 0, 0.445), seg=24)
    stem.tube([(0, 0, 0.44), (0.02, 0.01, 0.9), (-0.02, 0.0, 1.35), (0.01, 0.02, 1.7)], 0.016, 8, r_end=0.007)
    for i in range(22):
        a = i * 2.399
        zz = 0.7 + i * 0.047
        tilt = random.uniform(35, 70)
        part = lf if i % 3 else lf2
        size = random.uniform(0.11, 0.17)
        up = random.uniform(8, 48)
        reach = 0.05 + size * math.cos(rad(up))
        part.sphere(size, (reach * math.cos(a), reach * math.sin(a), zz + size * math.sin(rad(up))), scale=(0.5, 1.0, 0.07), seg=12, rot=(up, 0, math.degrees(a) - 90))
        stem.tube([(0, 0, zz - 0.05), (0.06 * math.cos(a), 0.06 * math.sin(a), zz + 0.03)], 0.004, 5)
    proto = stash([pot.obj("plant_pot", M["pot"], 0.5), soil.obj("plant_soil", M["soil"]), stem.obj("plant_stem", M["chair_wood"]), lf.obj("plant_leaves", M["leaf"]), lf2.obj("plant_leaves_b", M["leaf_light"])])
    for i, (x, z) in enumerate(PLAN["plants"]):
        copies(proto, f"plant_{i}", P(x, z), yaw=70 * i)


def fan():
    c = (-2.65, -(PLAN["tables4"][0][1] + PLAN["tables4"][3][1]) / 2, WALL_H - 0.17)
    body, blades = Part(), Part()
    body.cyl(0.012, 0.3, (c[0], c[1], c[2] - 0.15), seg=8)
    body.lathe([(0, -0.3), (0.05, -0.3), (0.085, -0.33), (0.085, -0.39), (0.05, -0.42), (0, -0.42)], c, steps=24)
    body.obj("fan_body", M["iron"])
    root = empty("fan_blades", (c[0], c[1], c[2] - 0.36))
    for k in range(4):
        blades.poly([(0.08, -0.05), (0.62, -0.075), (0.66, 0), (0.62, 0.075), (0.08, 0.05)], 0.008, (0, 0, 0), rot=(8, 0, k * 90), r=0.002)
    blades.obj("fan_blade_set", M["walnut"], 0.6, parent=root)


def tour_extras():
    """Parts the walk-through needs: the two cutaway walls and ceiling, the street side, reception, curtains."""
    pa = PLAN["partition"]
    door, wins = PLAN["door"], PLAN["windows"]
    shell = empty("shell")
    Part().box(R["w"] + 0.4, 0.18, WALL_H, P(-0.02, HZ + 0.09, WALL_H / 2), r=0.006).obj("shell_front", M["plaster"], 2.0, parent=shell)
    Part().box(0.18, R["d"] + 0.36, WALL_H, P(HX + 0.09, 0, WALL_H / 2), r=0.006).obj("shell_right", M["plaster"], 2.0, parent=shell)
    Part().box(0.012, pa["d"], WALL_H - 0.02, P(HX - 0.006, pa["z"], WALL_H / 2), r=0.0).obj("shell_right_tile", M["wall_tile"], 1.2, parent=shell)
    Part().box(R["w"] + 0.4, R["d"] + 0.36, 0.12, P(-0.02, 0, WALL_H + 0.06), r=0.006).obj("shell_ceiling", M["plaster"], 2.0, parent=shell)
    lights = Part()
    spots = [(x, z) for x in (-4.6, -1.4, 0.2) for z in (-1.1, 1.8, 3.9)] + [(4.4, 1.6), (4.4, 3.9), (2.3, -2.2), (3.9, -2.2), (5.4, -2.2), (3.9, -3.6)]
    for x, z in spots:
        lights.cyl(0.065, 0.008, P(x, z, WALL_H - 0.004), seg=20)
    lights.obj("shell_downlights", M["downlight"], parent=shell)
    frames, art = Part(), {"art_a": Part(), "art_b": Part(), "art_c": Part()}
    for k, x in enumerate((-4.2, -1.5, 3.9)):
        frames.box(0.96, 0.035, 0.7, P(x, HZ - 0.018, 1.75), r=0.008)
        art[("art_a", "art_b", "art_c")[k]].box(0.86, 0.01, 0.6, P(x, HZ - 0.04, 1.75), r=0.0)
    for k, z in enumerate((0.3, 2.6)):
        frames.box(0.035, 0.8, 1.0, P(HX - 0.018, z, 1.8), r=0.008)
        art[("art_c", "art_a")[k]].box(0.01, 0.7, 0.9, P(HX - 0.04, z, 1.8), r=0.0)
    frames.obj("shell_frames", M["walnut"], 1.0, parent=shell)
    for name, part in art.items():
        part.obj("shell_" + name, M[name], 0.3, parent=shell)

    # Street side: lawn, entrance path, hedges, bollard lights, trees, pavement and road.
    ext = empty("exterior_set")
    Part().box(70, 70, 0.3, P(-4, 0, -0.21), r=0.0).obj("lawn", M["lawn"], 3.0, parent=ext)
    path = Part()
    path.box(6.6, 1.9, 0.06, P(-HX - 5.4, door, -0.05), r=0.004)
    path.box(2.4, 70, 0.06, P(-HX - 9.9, 0, -0.05), r=0.004)
    path.obj("path", M["floor_tile"], 1.2, parent=ext)
    Part().box(9, 70, 0.06, P(-HX - 15.6, 0, -0.07), r=0.0).obj("road", M["asphalt"], 2.0, parent=ext)
    hedge, posts, glow = Part(), Part(), Part()
    for side in (-1, 1):
        hedge.box(5.6, 0.42, 0.5, P(-HX - 5.6, door + side * 1.32, 0.2), r=0.05, seg=3)
        for x in (-HX - 3.3, -HX - 5.6, -HX - 7.9):
            posts.cyl(0.04, 0.55, P(x, door + side * 0.86, 0.26), seg=12)
            glow.cyl(0.045, 0.09, P(x, door + side * 0.86, 0.58), seg=12)
    hedge.obj("hedges_path", M["hedge"], 0.25, parent=ext)
    posts.obj("bollards", M["iron"], parent=ext)
    glow.obj("bollard_lamps", M["sconce"], parent=ext)
    trunk, canopy, canopy2 = Part(), Part(), Part()
    for tx, tz, sc in ((-HX - 4.6, 6.4, 1.0), (-HX - 5.4, -7.2, 1.15), (-HX - 1.5, 8.5, 0.9)):
        trunk.tube([P(tx, tz, -0.05), P(tx + 0.05, tz, 1.3 * sc), P(tx - 0.04, tz + 0.05, 2.7 * sc)], 0.13 * sc, 10, r_end=0.07 * sc)
        for k in range(6):
            a = k * 1.05
            (canopy if k % 2 else canopy2).sphere(random.uniform(0.85, 1.2) * sc, P(tx + 0.75 * sc * math.cos(a), tz + 0.75 * sc * math.sin(a), (3.3 + 0.5 * (k % 3)) * sc),
                                                  scale=(1, 1, 0.82), seg=18, bumps=0.22, bump_scale=14)
    trunk.obj("tree_trunks", M["chair_wood"], parent=ext)
    canopy.obj("tree_canopy", M["hedge"], 0.5, parent=ext, smooth=80)
    canopy2.obj("tree_canopy_b", M["hedge"], 0.5, parent=ext, smooth=80)

    # Wall lights either side of the entrance.
    arm, lamp = Part(), Part()
    for z in (door - 1.3, door + 1.3):
        arm.box(0.1, 0.1, 0.05, P(-HX - 0.26, z, 2.33), r=0.008)
        arm.box(0.035, 0.035, 0.1, P(-HX - 0.3, z, 2.27), r=0.004)
        lamp.cyl(0.05, 0.2, P(-HX - 0.3, z, 2.12), seg=14)
    arm.obj("sconce_arms", M["iron"])
    lamp.obj("sconce_lamps", M["sconce"])

    # Reception stand just inside the entrance.
    rec = empty("reception", P(-5.42, 0.25))
    body, top, dark = Part(), Part(), Part()
    n = 7
    for k in range(n):
        body.box(0.025, 0.066, 0.98, (0.2, -0.24 + k * 0.08, 0.51), r=0.006)
    body.box(0.4, 0.56, 1.0, (0, 0, 0.52), r=0.004)
    top.box(0.5, 0.64, 0.035, (0, 0, 1.04), r=0.008)
    dark.box(0.014, 0.44, 0.13, (0.222, 0, 0.82), r=0.004)
    dark.cyl(0.012, 0.09, (0.02, 0, 1.1), seg=10)
    dark.cyl(0.06, 0.01, (0.02, 0, 1.062), seg=18)
    from mathutils import Euler
    tilt = Euler((rad(-24), 0, rad(90)))
    centre = Vector((0.03, 0, 1.12)) + tilt.to_matrix() @ Vector((0, 0.007, 0.085))
    dark.box(0.27, 0.012, 0.19, tuple(centre), r=0.004, rot=(-24, 0, 90))
    body.obj("reception_body", M["teak"], 1.2, parent=rec, uv_swap=True)
    top.obj("reception_top", M["marble"], 1.4, parent=rec)
    dark.obj("reception_dark", M["navy"], parent=rec)
    screen("screen_reception", 0.24, 0.16, M["screen_pos"], parent=rec, loc=(0.03, 0, 1.12), rot=(-24, 0, 90))
    label = text("RECEPTION", 0.06, 0.003, M["brass"], (0.23, 0, 0.795), rot=(90, 0, 90), name="reception_sign")
    label.parent = rec

    # Curtains inside each window.
    cloth, rods = Part(), Part()
    for z in wins:
        rods.cyl(0.012, 1.95, P(-HX + 0.08, z, 2.6), seg=10, rot=(90, 0, 0))
        for side in (-1, 1):
            front = [(0.03 * math.sin(k / 24 * math.pi * 7), -0.17 + 0.34 * k / 24) for k in range(25)]
            outline = front + [(x + 0.014, y) for x, y in reversed(front)]
            cloth.poly(outline, 2.3, P(-HX + 0.08, z + side * 0.74, 0.3))
    cloth.obj("curtains", M["curtain"], 0.2)
    rods.obj("curtain_rods", M["brass"])


architecture()
tour_extras()
dining()
stool = stool_proto()
counter_pendant = pendant_proto(0.85)
FOOD = dishes()
counter()
kitchen()
plants()
fan()
for ob in [o for o in bpy.data.objects if o.get("proto")]:
    bpy.data.objects.remove(ob)
tris = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.data.polygons)
print(f"RESTAURANT objects={len(bpy.data.objects)} meshes={len(bpy.data.meshes)} triangles={tris}")

# ================================================================ outputs
if "glb" in ARGS:
    out = os.path.join(CLIENT, "public", "models")
    os.makedirs(out, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(out, "restaurant.glb"), export_format="GLB", export_apply=False, export_cameras=False, export_lights=False,
        export_image_format="JPEG", export_jpeg_quality=84, export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
        export_tangents=False, export_yup=True,
    )
    print("RESTAURANT glb bytes", os.path.getsize(os.path.join(out, "restaurant.glb")))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "restaurant.blend"), compress=True)

if "render" in ARGS or "final" in ARGS:
    final = "final" in ARGS
    cam_data = bpy.data.cameras.new("camera")
    cam_data.lens = 42
    cam = bpy.data.objects.new("camera", cam_data)
    scene.collection.objects.link(cam)
    view = os.environ.get("VIEW", "hero")
    views = {"hero": ((10.5, 12.5, 8.5), (0, 0.35, 1.0), 42), "table": ((3.2, 2.6, 1.7), (1.4, 0.6, 0.8), 60), "kitchen": ((4.6, 1.2, 2.3), (3.4, -3.4, 1.1), 30),
             "counter": ((-0.4, 1.0, 1.9), (-2.2, -2.9, 1.2), 35), "exterior": ((-17, 4.5, 3.2), (-6, -0.6, 1.5), 30),
             "food": ((2.5, 4.3, 1.75), (1.4, 3.0, 0.8), 38), "reception": ((-3.4, -1.0, 1.55), (-5.42, 0.25, 1.0), 32)}
    if view != "exterior":
        for name in ("shell", "exterior_set"):
            for ob in list(bpy.data.objects[name].children_recursive) + [bpy.data.objects[name]]:
                bpy.data.objects.remove(ob)
    (cx, cz, cy), (tx, tz, ty), cam_data.lens = views[view]
    cam.location = P(cx, cz, cy)
    cam.rotation_euler = (P(tx, tz, ty) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    world = bpy.data.worlds.new("world")
    scene.world = world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    env = nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource("DATAFILES"), "studiolights", "world", "city.exr"))
    links.new(env.outputs["Color"], nodes["Background"].inputs["Color"])
    nodes["Background"].inputs["Strength"].default_value = 0.7
    # The camera sees a plain studio backdrop; the scene is still lit and reflected by the HDRI.
    plain, mix, path = nodes.new("ShaderNodeBackground"), nodes.new("ShaderNodeMixShader"), nodes.new("ShaderNodeLightPath")
    plain.inputs["Color"].default_value = (0.72, 0.77, 0.83, 1)
    links.new(path.outputs["Is Camera Ray"], mix.inputs["Fac"])
    links.new(nodes["Background"].outputs["Background"], mix.inputs[1])
    links.new(plain.outputs["Background"], mix.inputs[2])
    links.new(mix.outputs["Shader"], nodes["World Output"].inputs["Surface"])
    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy, sun.angle, sun.color = 3.2, rad(3), (1.0, 0.93, 0.82)
    so = bpy.data.objects.new("sun", sun)
    scene.collection.objects.link(so)
    so.rotation_euler = (rad(52), 0, rad(-118))
    for ob in list(bpy.data.objects):
        if ob.type == "MESH" and ob.data.materials and ob.data.materials[0] and ob.data.materials[0].name in ("bulb", "heat_lamp"):
            l = bpy.data.lights.new("warm", "POINT")
            l.energy, l.color, l.shadow_soft_size = 28, (1.0, 0.72, 0.42), 0.05
            lo = bpy.data.objects.new("warm", l)
            scene.collection.objects.link(lo)
            lo.parent = ob
            lo.location = Vector(ob.bound_box[0]).lerp(Vector(ob.bound_box[6]), 0.5) - Vector((0, 0, 0.08))

    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for device in prefs.devices:
        device.use = True
    scene.cycles.device = "GPU"
    scene.cycles.samples = 256 if final else 56
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 8
    scene.render.resolution_x, scene.render.resolution_y = (2560, 1600) if final else (1440, 900)
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.35
    scene.render.filepath = os.path.join(HERE, "renders", f"{view}{'-final' if final else ''}.png")
    bpy.ops.render.render(write_still=True)
    if final:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "restaurant.blend"), compress=True)
