"""IYANEXT product desk.

Run:  Blender -b --factory-startup -P product-desk/build_desk.py -- preview|final|glb
Units are metres. X is right, +Y is away from the camera, Z is up.
"""
import math
import os
import random
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(HERE, "..", "client", "public")
MODE = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "preview"
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def lin(hex_colour):
    def channel(v):
        v /= 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    return tuple(channel(int(hex_colour[i : i + 2], 16)) for i in (0, 2, 4)) + (1.0,)


def material(name, colour, rough=0.5, metal=0.0, coat=0.0, emit=None, emit_strength=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(colour)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = lin(emit)
        b.inputs["Emission Strength"].default_value = emit_strength
    return m


def image_material(name, image, rough, emission=0.0, alpha=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes, links = m.node_tree.nodes, m.node_tree.links
    b = nodes["Principled BSDF"]
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    tex.extension = "EXTEND"
    b.inputs["Roughness"].default_value = rough
    if emission:
        # A lit screen: the picture is the light, the surface only adds a faint reflection.
        b.inputs["Base Color"].default_value = (0.004, 0.004, 0.005, 1)
        b.inputs["Specular IOR Level"].default_value = 0.25
        links.new(tex.outputs["Color"], b.inputs["Emission Color"])
        b.inputs["Emission Strength"].default_value = emission
    else:
        links.new(tex.outputs["Color"], b.inputs["Base Color"])
    if alpha:
        links.new(tex.outputs["Alpha"], b.inputs["Alpha"])
    return m


def load(path):
    img = bpy.data.images.load(os.path.join(PUBLIC, path))
    img.pack()
    return img


def link(name, mesh, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    ob = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(ob)
    if mat:
        mesh.materials.append(mat)
    ob.parent = parent
    ob.location = loc
    ob.rotation_euler = rot
    return ob


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    ob = bpy.data.objects.new(name, None)
    scene.collection.objects.link(ob)
    ob.parent = parent
    ob.location = loc
    ob.rotation_euler = rot
    return ob


def finish(ob, bevel=0.0, segments=3):
    for p in ob.data.polygons:
        p.use_smooth = True
    ob.data.set_sharp_from_angle(angle=math.radians(40))
    if bevel:
        mod = ob.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.harden_normals = True
    return ob


def rounded_outline(w, h, r, steps=10):
    r = min(r, w / 2 - 1e-5, h / 2 - 1e-5)
    pts = []
    for cx, cy, start in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90),
                          (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(steps + 1):
            a = math.radians(start + 90 * i / steps)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def slab(name, w, h, t, r, mat, upright=False, bevel=0.0008, **kw):
    """Rounded-corner slab. Flat: sits on z=0. Upright: sits on z=0 facing -Y, thickness to +Y."""
    bm = bmesh.new()
    face = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in rounded_outline(w, h, r)])
    top = bmesh.ops.extrude_face_region(bm, geom=[face])
    bmesh.ops.translate(bm, vec=(0, 0, t), verts=[v for v in top["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if upright:
        bm.transform(Matrix.Translation((0, t, h / 2)) @ Matrix.Rotation(math.radians(90), 4, "X"))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    return finish(link(name, me, mat, **kw), bevel)


def picture(name, w, h, r, mat, image=None, upright=True, **kw):
    """Flat rounded rectangle with UVs; crops the image to fill without stretching."""
    pts = rounded_outline(w, h, r)
    me = bpy.data.meshes.new(name)
    verts = [(x, 0, y + h / 2) if upright else (x, y, 0) for x, y in pts]
    me.from_pydata(verts, [], [list(range(len(verts)))])
    su = sv = 1.0
    if image:
        want, have = w / h, image.size[0] / image.size[1]
        if have > want:
            su = want / have
        else:
            sv = have / want
    uv = me.uv_layers.new()
    for loop in me.loops:
        x, y = pts[loop.vertex_index]
        uv.data[loop.index].uv = (0.5 + x / w * su, 0.5 + y / h * sv)
    return link(name, me, mat, **kw)


def lathe(name, profile, mat, steps=72, bevel=0.0, **kw):
    """Revolve a list of (radius, z) points about Z."""
    me = bpy.data.meshes.new(name)
    verts, faces = [], []
    for i in range(steps):
        a = 2 * math.pi * i / steps
        verts += [(r * math.cos(a), r * math.sin(a), z) for r, z in profile]
    n = len(profile)
    for i in range(steps):
        j = (i + 1) % steps
        faces += [(i * n + k, j * n + k, j * n + k + 1, i * n + k + 1) for k in range(n - 1)]
    me.from_pydata(verts, [], faces)
    return finish(link(name, me, mat, **kw), bevel)


def tube(name, points, radius, mat, parent=None):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 4
    cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(len(points) - 1)
    for bp, co in zip(sp.bezier_points, points):
        bp.co = co
        bp.handle_left_type = bp.handle_right_type = "AUTO"
    ob = bpy.data.objects.new(name, cu)
    scene.collection.objects.link(ob)
    cu.materials.append(mat)
    ob.parent = parent
    return ob


# ---------------------------------------------------------------- textures
def pixel_image(name, rgb):
    h, w, _ = rgb.shape
    img = bpy.data.images.new(name, w, h, alpha=True)
    rgba = np.ones((h, w, 4), np.float32)
    rgba[..., :3] = np.clip(rgb, 0, 1)
    img.pixels.foreach_set(rgba.ravel())
    img.pack()
    return img


def value_noise(w, h, cx, cy, seed):
    rng = np.random.default_rng(seed)
    grid = rng.random((cy + 2, cx + 2))
    x = np.linspace(0, cx, w, endpoint=False)
    y = np.linspace(0, cy, h, endpoint=False)
    xi, yi = x.astype(int), y.astype(int)
    fx, fy = x - xi, (y - yi)[:, None]
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    a, b = grid[yi][:, xi], grid[yi][:, xi + 1]
    c, d = grid[yi + 1][:, xi], grid[yi + 1][:, xi + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy


def wood_image():
    w, h, planks = 2048, 1024, 6
    ph = h // planks + 1
    out = np.zeros((h, w, 3), np.float32)
    base = np.array([0.46, 0.30, 0.18])
    for i in range(planks):
        y0, y1 = i * ph, min((i + 1) * ph, h)
        rows = y1 - y0
        warp = value_noise(w, rows, 5, 3, 10 + i) * 5.0
        rings = np.sin((np.linspace(0, 7, rows)[:, None] + warp) * 2 * math.pi)
        fine = value_noise(w, rows, 36, 90, 40 + i) - 0.5
        pores = value_noise(w, rows, 500, 160, 70 + i) - 0.5
        tone = 1 + 0.07 * rings + 0.20 * fine + 0.10 * pores + random.uniform(-0.09, 0.09)
        out[y0:y1] = base * tone[..., None]
        out[y0 : y0 + 2] *= 0.55
    return pixel_image("oak", out)


# ---------------------------------------------------------------- materials
alu = material("aluminium", "b9bec6", 0.32, 1.0)
alu_dark = material("aluminium_dark", "6d737d", 0.38, 1.0)
black = material("black_plastic", "101216", 0.42)
black_gloss = material("black_glass", "050608", 0.06, coat=0.3)
graphite = material("graphite", "24272d", 0.34, coat=0.2)
white = material("white_plastic", "e8e9ec", 0.3)
paper = material("paper", "f4f2ec", 0.85)
ink = material("ink", "3a3d44", 0.8)
navy = material("navy_ceramic", "021b38", 0.16, coat=0.5)
ceramic = material("white_ceramic", "ecebe6", 0.22, coat=0.4)
soil = material("soil", "2a1c12", 0.95)
leaf = material("leaf", "3f6b34", 0.48)
leaf_light = material("leaf_light", "5d8a3f", 0.5)
red = material("scanner_window", "4a0508", 0.08, coat=0.5, emit="ff2a1a", emit_strength=0.25)
led = material("led", "00e8c6", 0.3, emit="00e8c6", emit_strength=3.0)
wall = material("wall", "e7e9ee", 0.92)
oak = image_material("oak", wood_image(), 0.38)

# ---------------------------------------------------------------- desk and room
desk = slab("desk_top", 1.5, 0.78, 0.04, 0.012, oak, bevel=0.003, loc=(0, 0.02, -0.04))
uv = desk.data.uv_layers.new()
for loop in desk.data.loops:
    co = desk.data.vertices[loop.vertex_index].co
    uv.data[loop.index].uv = (co.x / 1.5 + 0.5, co.y / 0.78 + 0.5 + co.z)
slab("wall", 4.0, 2.4, 0.05, 0.01, wall, upright=True, loc=(0, 0.56, -0.8))

# ---------------------------------------------------------------- laptop
lap = empty("laptop", (-0.035, 0.085, 0), (0, 0, math.radians(3)))
W, D, T = 0.356, 0.245, 0.013
slab("lap_base", W, D, T, 0.014, alu, parent=lap, bevel=0.0016)
slab("lap_keywell", 0.310, 0.118, 0.0006, 0.005, graphite, parent=lap, loc=(0, 0.035, T), bevel=0)
rows = [[1] * 14, [1] * 13 + [1.6], [1.5] + [1] * 13, [1.8] + [1] * 11 + [1.8],
        [2.3] + [1] * 10 + [2.3], [1.2, 1.2, 1.2, 1.4, 5.6, 1.4, 1.2, 1.2, 1.2]]
y = 0.0845
for index, row in enumerate(rows):
    kh = 0.0115 if index == 0 else 0.0165
    unit = (0.302 - 0.0025 * (len(row) - 1)) / sum(row)
    x = -0.151
    for k in row:
        slab("key", k * unit, kh, 0.0022, 0.0022, black, parent=lap,
             loc=(x + k * unit / 2, y - kh / 2, T), bevel=0.0005)
        x += k * unit + 0.0025
    y -= kh + 0.0025
slab("lap_trackpad", 0.135, 0.080, 0.0007, 0.006, alu_dark, parent=lap, loc=(0, -0.070, T), bevel=0.0002)
tube("lap_hinge", [(-0.135, D / 2 - 0.004, T), (0.135, D / 2 - 0.004, T)], 0.0045, alu_dark, parent=lap)
lid = empty("lap_lid", (0, D / 2 - 0.004, T + 0.002), (math.radians(-14), 0, 0), parent=lap)
slab("lid_shell", W, 0.236, 0.006, 0.014, alu, upright=True, parent=lid)
slab("lid_bezel", W - 0.004, 0.232, 0.0006, 0.012, black_gloss, upright=True, parent=lid,
     loc=(0, -0.0006, 0.002), bevel=0)
shot = load("images/gleedesks/gleedesks-dashboard.jpg")
picture("lap_screen", 0.336, 0.210, 0.003, image_material("screen_laptop", shot, 0.12, 1.0), shot,
        parent=lid, loc=(0, -0.0009, 0.015))

# ---------------------------------------------------------------- tablet (billing) on a stand
tab = empty("tablet", (-0.370, 0.020, 0), (0, 0, math.radians(24)))
slab("tab_foot", 0.110, 0.095, 0.006, 0.016, alu, parent=tab, loc=(0, 0.035, 0))
slab("tab_neck", 0.055, 0.100, 0.006, 0.008, alu, upright=True, parent=tab, loc=(0, 0.050, 0.004))
slab("tab_lip", 0.110, 0.020, 0.010, 0.004, alu, parent=tab, loc=(0, -0.001, 0.014))
tilt = empty("tab_tilt", (0, 0.004, 0.024), (math.radians(-16), 0, 0), parent=tab)
slab("tab_body", 0.262, 0.178, 0.0075, 0.014, graphite, upright=True, parent=tilt)
slab("tab_glass", 0.258, 0.174, 0.0005, 0.012, black_gloss, upright=True, parent=tilt,
     loc=(0, -0.0005, 0.002), bevel=0)
shot = load("images/billing/billing-screen.jpg")
picture("tab_screen", 0.242, 0.150, 0.002, image_material("screen_tablet", shot, 0.1, 1.0), shot,
        parent=tilt, loc=(0, -0.0008, 0.014))

# ---------------------------------------------------------------- phone (parent app)
pho = empty("phone", (0.205, -0.085, 0), (0, 0, math.radians(-16)))
slab("pho_foot", 0.066, 0.062, 0.007, 0.012, alu_dark, parent=pho, loc=(0, 0.014, 0))
slab("pho_lip", 0.066, 0.012, 0.008, 0.003, alu_dark, parent=pho, loc=(0, -0.012, 0.005))
slab("pho_back", 0.040, 0.070, 0.005, 0.007, alu_dark, upright=True, parent=pho, loc=(0, 0.028, 0.004))
tilt = empty("pho_tilt", (0, -0.004, 0.012), (math.radians(-15), 0, 0), parent=pho)
slab("pho_body", 0.076, 0.160, 0.008, 0.012, graphite, upright=True, parent=tilt, bevel=0.0015)
slab("pho_glass", 0.073, 0.157, 0.0005, 0.011, black_gloss, upright=True, parent=tilt,
     loc=(0, -0.0005, 0.0015), bevel=0)
shot = load("images/gleedesks/app-parent.jpg")
picture("pho_screen", 0.0685, 0.1500, 0.009, image_material("screen_phone", shot, 0.1, 1.0), shot,
        parent=tilt, loc=(0, -0.0008, 0.005))

# ---------------------------------------------------------------- receipt printer
pri = empty("printer", (0.335, 0.055, 0), (0, 0, math.radians(-23)))
slab("pri_body", 0.140, 0.165, 0.092, 0.022, graphite, parent=pri, bevel=0.006)
slab("pri_lid", 0.126, 0.110, 0.014, 0.018, black, parent=pri, loc=(0, 0.018, 0.090), bevel=0.004)
slab("pri_slot", 0.092, 0.012, 0.002, 0.003, black_gloss, parent=pri, loc=(0, -0.047, 0.0915), bevel=0)
slab("pri_button", 0.022, 0.012, 0.003, 0.004, alu_dark, parent=pri, loc=(0.040, -0.068, 0.091))
slab("pri_led", 0.012, 0.0035, 0.0015, 0.0015, led, parent=pri, loc=(-0.042, -0.068, 0.0918), bevel=0)

# Paper comes out of the slot and curls forward over the front edge.
path = [(-0.047, 0.092), (-0.048, 0.125), (-0.052, 0.150), (-0.064, 0.166), (-0.082, 0.170),
        (-0.099, 0.160), (-0.108, 0.140), (-0.110, 0.115), (-0.110, 0.092)]
me = bpy.data.meshes.new("receipt")
me.from_pydata([(sx * 0.040, py, pz) for py, pz in path for sx in (-1, 1)], [],
               [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(path) - 1)])
finish(link("receipt", me, paper, parent=pri))
# Plain print lines on the flat part facing the camera (no invented shop or prices).
for i, (lw, x) in enumerate([(0.042, 0), (0.062, 0), (0.030, -0.016), (0.058, -0.002), (0.046, -0.008), (0.024, 0.019)]):
    z = 0.142 - i * 0.0078
    slab("print_line", lw, 0.0022, 0.0002, 0.001, ink, upright=True, parent=pri, loc=(x, -0.1109, z), bevel=0)

# ---------------------------------------------------------------- barcode scanner on its cradle
sca = empty("scanner", (0.385, -0.170, 0), (0, 0, math.radians(-38)))
lathe("sca_base", [(0.0, 0), (0.046, 0), (0.046, 0.010), (0.038, 0.018), (0.0, 0.020)], black, parent=sca, bevel=0.002)
grip = empty("sca_grip", (0, 0.004, 0.016), (math.radians(-13), 0, 0), parent=sca)
slab("sca_handle", 0.034, 0.030, 0.088, 0.012, graphite, parent=grip, bevel=0.005)
slab("sca_trigger", 0.012, 0.010, 0.026, 0.004, black, parent=grip, loc=(0, -0.018, 0.052), bevel=0.002)
head = empty("sca_head", (0, -0.004, 0.096), (math.radians(14), 0, 0), parent=grip)
slab("sca_shell", 0.062, 0.096, 0.044, 0.022, graphite, parent=head, loc=(0, -0.008, -0.016), bevel=0.012)
slab("sca_bumper", 0.060, 0.038, 0.010, 0.006, black, upright=True, parent=head, loc=(0, -0.062, -0.013), bevel=0.002)
slab("sca_window", 0.044, 0.022, 0.001, 0.004, red, upright=True, parent=head, loc=(0, -0.0627, -0.005), bevel=0)
tube("sca_cable", [(0.0, 0.043, 0.006), (0.02, 0.085, 0.003), (-0.01, 0.135, 0.003), (-0.05, 0.150, 0.003),
                   (-0.075, 0.200, 0.003)], 0.0026, black, parent=sca)

# ---------------------------------------------------------------- IYANEXT block sign
logo = load("logo.png")
ratio = logo.size[0] / logo.size[1]
sign = empty("sign", (-0.165, -0.165, 0), (0, 0, math.radians(9)))
sw = 0.175
sh = max(0.052, (sw - 0.022) / ratio + 0.016)
slab("sign_block", sw, sh, 0.022, 0.006, white, upright=True, parent=sign, bevel=0.0025)
lw = min(sw - 0.022, (sh - 0.014) * ratio)
picture("sign_logo", lw, lw / ratio, 0.0005, image_material("logo", logo, 0.35, alpha=True), logo,
        parent=sign, loc=(0, -0.0004, (sh - lw / ratio) / 2))

# ---------------------------------------------------------------- plant
pla = empty("plant", (0.300, 0.265, 0))
lathe("pot", [(0.0, 0), (0.048, 0), (0.066, 0.105), (0.068, 0.112), (0.061, 0.112), (0.056, 0.098), (0.0, 0.098)],
      ceramic, parent=pla, bevel=0.0015)
lathe("soil", [(0.0, 0.101), (0.058, 0.099)], soil, parent=pla)


def blade(length, width, mat, parent, yaw, lean):
    n = 14
    verts, faces = [], []
    for i in range(n + 1):
        t = i / n
        half = width * math.sin(math.pi * min(0.97, t * 0.85 + 0.08)) / 2
        out = length * (math.sin(lean) * t + 0.35 * t * t * math.sin(lean))
        up = length * (math.cos(lean) * t - 0.22 * t * t)
        verts += [(out, -half, up), (out - 0.006 * math.sin(math.pi * t), 0, up), (out, half, up)]
    for i in range(n):
        a = i * 3
        faces += [(a, a + 3, a + 4, a + 1), (a + 1, a + 4, a + 5, a + 2)]
    me = bpy.data.meshes.new("leaf")
    me.from_pydata(verts, [], faces)
    finish(link("leaf", me, mat, parent=parent, loc=(0, 0, 0.098), rot=(0, 0, yaw)))


for i in range(34):
    blade(random.uniform(0.11, 0.23), random.uniform(0.028, 0.050), random.choice([leaf, leaf, leaf_light]),
          pla, i * 2.399, random.uniform(0.15, 1.0))

# ---------------------------------------------------------------- mug, notebook, pen
mug = empty("mug", (-0.445, -0.175, 0), (0, 0, math.radians(195)))
lathe("mug_body", [(0.0, 0), (0.036, 0), (0.040, 0.006), (0.041, 0.096), (0.0393, 0.0975), (0.0372, 0.096),
                   (0.036, 0.012), (0.0, 0.010)], navy, parent=mug)
lathe("coffee", [(0.0, 0.080), (0.0368, 0.080)], material("coffee", "2b1508", 0.12), parent=mug)
tube("mug_handle", [(0.040, 0, 0.078), (0.064, 0, 0.070), (0.067, 0, 0.048), (0.058, 0, 0.030), (0.040, 0, 0.024)],
     0.0058, navy, parent=mug)

note = empty("notebook", (0.050, -0.215, 0), (0, 0, math.radians(-7)))
slab("note_pages", 0.142, 0.100, 0.010, 0.005, paper, parent=note, bevel=0.0006)
slab("note_cover", 0.147, 0.104, 0.0025, 0.007, material("cover", "0d2a4f", 0.55), parent=note, loc=(0, 0, 0.010))
slab("note_band", 0.006, 0.105, 0.0006, 0.001, material("band", "00b89d", 0.6), parent=note,
     loc=(0.048, 0, 0.0125), bevel=0)
tube("pen", [(-0.060, -0.022, 0.0175), (0.045, 0.026, 0.0175)], 0.0047, alu_dark, parent=note)
tube("pen_tip", [(0.045, 0.026, 0.0175), (0.055, 0.0306, 0.0175)], 0.0024, alu, parent=note)

# ---------------------------------------------------------------- camera and light
cam_data = bpy.data.cameras.new("camera")
cam_data.lens = 62
cam = link("camera", cam_data, loc=(0.085, -1.33, 0.66))
target = Vector((-0.005, 0.0, 0.082))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
cam_data.dof.use_dof = True
cam_data.dof.focus_distance = (Vector((-0.04, 0.02, 0.10)) - cam.location).length
cam_data.dof.aperture_fstop = 4.5
scene.camera = cam

world = bpy.data.worlds.new("world")
scene.world = world
world.use_nodes = True
nodes, links = world.node_tree.nodes, world.node_tree.links
env = nodes.new("ShaderNodeTexEnvironment")
env.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource("DATAFILES"), "studiolights", "world", "interior.exr"))
links.new(env.outputs["Color"], nodes["Background"].inputs["Color"])
nodes["Background"].inputs["Strength"].default_value = 0.45


def area(name, loc, size, energy, colour):
    l = bpy.data.lights.new(name, "AREA")
    l.size = size
    l.energy = energy
    l.color = colour
    ob = link(name, l, loc=loc)
    ob.rotation_euler = (Vector((0, 0.05, 0.05)) - ob.location).to_track_quat("-Z", "Y").to_euler()


area("window", (-1.10, -0.35, 0.95), 0.45, 17, (1.0, 0.93, 0.84))
area("fill", (1.20, -0.70, 0.55), 1.2, 4, (0.84, 0.90, 1.0))
area("rim", (0.55, 0.40, 0.75), 0.35, 5, (0.80, 0.88, 1.0))

# ---------------------------------------------------------------- output
if MODE == "glb":
    bpy.data.objects.remove(bpy.data.objects["wall"])
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(HERE, "product-desk.glb"), export_format="GLB", export_apply=True,
        export_cameras=True, export_lights=False, export_image_format="AUTO",
        export_draco_mesh_compression_enable=True,
    )
else:
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for device in prefs.devices:
        device.use = True
    scene.cycles.device = "GPU"
    final = MODE == "final"
    scene.cycles.samples = 320 if final else 48
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = (2880, 1800) if final else (1440, 900)
    # Standard keeps the app screenshots true to their real colours.
    scene.view_settings.view_transform = "AgX" if False else "Standard"
    scene.view_settings.exposure = -0.1
    scene.render.filepath = os.path.join(HERE, "product-desk.png" if final else "preview.png")
    bpy.ops.render.render(write_still=True)
    if final:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "product-desk.blend"), compress=True)
