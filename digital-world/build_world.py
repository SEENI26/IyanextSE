# IYANEXT Digital World — Blender build script.
# Run:  blender -b -P build_world.py
# Writes, next to this file:
#   digital-world.blend   editable source: every part is its own object, grouped under
#                         one parent per building (School, Hotel, ComputerStore, Factory, Hub)
#   digital-world.glb     optimised export for the website: one mesh per building
#   preview.png           a studio render used to check proportions and lighting
# Blender units are metres-ish; Z is up, +Y is the back of the model.
import bpy, bmesh, math, os
from mathutils import Vector, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
root = scene.collection

# ---------------------------------------------------------------- materials
def mat(name, color, rough=0.6, metal=0.0, emit=None, strength=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    c = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]  # sRGB -> linear
    b.inputs["Base Color"].default_value = (*c, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        e = [int(emit[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        e = [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in e]
        b.inputs["Emission Color"].default_value = (*e, 1)
        b.inputs["Emission Strength"].default_value = strength
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
        m.blend_method = 'BLEND' if hasattr(m, 'blend_method') else m.blend_method
    return m

M = dict(
    white=mat("White", "#EEF2F8", 0.6),
    base=mat("Base", "#E4EAF3", 0.55),
    tier=mat("Tier", "#CDD8E8", 0.55),
    navy=mat("Navy", "#0B3B82", 0.35, 0.2),
    blue=mat("Blue", "#1C62C4", 0.3, 0.3),
    glass=mat("Glass", "#9FD4F0", 0.08, 0.3, alpha=0.45),
    band=mat("HubBand", "#0E3E8C", 0.15, 0.4, emit="#1A6CD8", strength=0.7),
    window=mat("WindowWarm", "#F6C277", 0.3, 0.0, emit="#FFB347", strength=1.3),
    hubcore=mat("HubCore", "#8FCFF2", 0.15, 0.2, emit="#4FB8F0", strength=0.9),
    screen=mat("ScreenBlue", "#7FD4FF", 0.2, 0.0, emit="#3FB5FF", strength=3.0),
    cyan=mat("CyanGlow", "#35C6E8", 0.3, 0.0, emit="#35C6E8", strength=2.4),
    road=mat("Road", "#4B5361", 0.9),
    line=mat("RoadLine", "#F4F6FA", 0.8),
    grass=mat("Grass", "#7FC46A", 0.95),
    leaf=mat("Leaf", "#4FA24E", 0.9),
    leaf2=mat("LeafLight", "#73BD5C", 0.9),
    trunk=mat("Trunk", "#8A5A3C", 0.9),
    wood=mat("Wood", "#D9A066", 0.7),
    metal=mat("Metal", "#C6CEDA", 0.35, 0.85),
    dark=mat("Dark", "#2B3340", 0.6, 0.2),
    yellow=mat("Yellow", "#F5B81C", 0.5),
    water=mat("Water", "#3CC8F0", 0.05, 0.1, emit="#2AB7E8", strength=0.6),
    carton=mat("Carton", "#C99A62", 0.9),
    lamp=mat("LampGlow", "#FFE9B0", 0.3, 0.0, emit="#FFD27A", strength=3.0),
    court=mat("Court", "#4FB36B", 0.9),
    red=mat("Tail", "#D8503C", 0.5),
)

# ---------------------------------------------------------------- helpers
def obj_from(bm, name, material, parent, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), smooth=False):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    me.materials.append(material)
    o = bpy.data.objects.new(name, me)
    root.objects.link(o)
    o.location, o.rotation_euler, o.scale = loc, Euler(rot), scale
    if parent:
        o.parent = parent
    return o

def box(name, size, loc, material, parent, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    return obj_from(bm, name, material, parent, loc, rot, size)

def cyl(name, r, h, loc, material, parent, rot=(0, 0, 0), r2=None, seg=40):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    return obj_from(bm, name, material, parent, loc, rot, smooth=True)

def ball(name, r, loc, material, parent, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)
    return obj_from(bm, name, material, parent, loc, scale=scale, smooth=True)

def ring(name, r_out, r_in, h, loc, material, parent, seg=64):
    """A flat ring or an upright band: an extruded annulus."""
    bm = bmesh.new()
    vo = [bm.verts.new((math.cos(a) * r_out, math.sin(a) * r_out, 0)) for a in [i * 2 * math.pi / seg for i in range(seg)]]
    vi = [bm.verts.new((math.cos(a) * r_in, math.sin(a) * r_in, 0)) for a in [i * 2 * math.pi / seg for i in range(seg)]]
    faces = [bm.faces.new((vo[i], vo[(i + 1) % seg], vi[(i + 1) % seg], vi[i])) for i in range(seg)]
    ext = bmesh.ops.extrude_face_region(bm, geom=faces)
    bmesh.ops.translate(bm, vec=(0, 0, h), verts=[v for v in ext["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj_from(bm, name, material, parent, loc, smooth=True)

def slab(name, w, d, r, h, loc, material, parent, seg=10):
    """A rounded rectangle extruded upwards by h."""
    bm = bmesh.new()
    pts = []
    for cx, cy, a0 in ((w / 2 - r, d / 2 - r, 0), (-w / 2 + r, d / 2 - r, 90), (-w / 2 + r, -d / 2 + r, 180), (w / 2 - r, -d / 2 + r, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r, 0))
    face = bm.faces.new([bm.verts.new(p) for p in pts])
    ext = bmesh.ops.extrude_face_region(bm, geom=[face])
    bmesh.ops.translate(bm, vec=(0, 0, h), verts=[v for v in ext["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj_from(bm, name, material, parent, loc)

def roof(name, w, d, h, loc, material, parent):
    """A pitched roof: a triangular prism, ridge along X."""
    bm = bmesh.new()
    v = [bm.verts.new(p) for p in ((-w / 2, -d / 2, 0), (w / 2, -d / 2, 0), (w / 2, d / 2, 0), (-w / 2, d / 2, 0), (-w / 2, 0, h), (w / 2, 0, h))]
    for f in ((0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)):
        bm.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj_from(bm, name, material, parent, loc)

def text(name, body, size, loc, material, parent, rot=(math.radians(90), 0, 0), depth=0.03):
    cu = bpy.data.curves.new(name + "Curve", 'FONT')
    cu.body, cu.size, cu.extrude, cu.align_x, cu.align_y = body, size, depth, 'CENTER', 'CENTER'
    tmp = bpy.data.objects.new(name + "Tmp", cu)
    root.objects.link(tmp)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(tmp)
    me.materials.append(material)
    o = bpy.data.objects.new(name, me)
    root.objects.link(o)
    o.location, o.rotation_euler = loc, Euler(rot)
    if parent:
        o.parent = parent
    return o

def image_plane(name, path, w, h, loc, parent):
    """An upright sign showing an image with a transparent background, facing the front (-Y)."""
    img = bpy.data.images.load(path)
    img.pack()
    m = bpy.data.materials.new(name + "Mat")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = img
    nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(tex.outputs["Alpha"], b.inputs["Alpha"])
    nt.links.new(tex.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 0.35
    b.inputs["Roughness"].default_value = 0.5
    if hasattr(m, 'blend_method'):
        m.blend_method = 'BLEND'
    bm = bmesh.new()
    v = [bm.verts.new(c) for c in ((-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2))]
    f = bm.faces.new(v)
    uv = bm.loops.layers.uv.new("UVMap")
    for loop, co in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        loop[uv].uv = co
    return obj_from(bm, name, m, parent, loc)

def group(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = 0.5
    root.objects.link(e)
    e.location = loc
    return e

def sign(name, title, w, loc, parent, size=0.34, rot_z=0.0):
    g = group(name + "Sign", loc)
    g.parent = parent
    g.rotation_euler = Euler((0, 0, rot_z))
    box(name + "Board", (w, 0.08, 0.62), (0, 0, 0), M["navy"], g)
    box(name + "BoardEdge", (w + 0.06, 0.05, 0.05), (0, 0, -0.33), M["cyan"], g)
    text(name + "Text", title, size, (0, -0.045, 0), M["white"], g)
    return g

def windows(name, w, floors, loc, parent, floor_h=0.62, cols=None, facing=-1):
    """Rows of warm lit windows on a facade facing -Y (or +Y)."""
    cols = cols or max(2, int(w / 0.62))
    gap = w / cols
    for f in range(floors):
        for c in range(cols):
            box(f"{name}W{f}_{c}", (gap * 0.72, 0.04, floor_h * 0.6), (loc[0] - w / 2 + gap * (c + 0.5), loc[1] + facing * 0.02, loc[2] + floor_h * (f + 0.5)), M["window"], parent)

def tree(i, x, y, parent, s=1.0, palm=False):
    g = group(f"Tree{i}", (x, y, 0))
    g.parent = parent
    if palm:
        cyl(f"Palm{i}Trunk", 0.07 * s, 1.5 * s, (0, 0, 0.75 * s), M["trunk"], g, seg=10)
        for k in range(6):
            a = k * math.pi / 3
            ball(f"Palm{i}Leaf{k}", 0.5 * s, (math.cos(a) * 0.38 * s, math.sin(a) * 0.38 * s, 1.5 * s), M["leaf"], g, scale=(1, 0.32, 0.16)).rotation_euler = Euler((0, 0.5, a))
        return g
    cyl(f"Tree{i}Trunk", 0.07 * s, 0.7 * s, (0, 0, 0.35 * s), M["trunk"], g, seg=10)
    ball(f"Tree{i}A", 0.5 * s, (0, 0, 0.95 * s), M["leaf"], g)
    ball(f"Tree{i}B", 0.36 * s, (0.28 * s, 0.1 * s, 1.2 * s), M["leaf2"], g)
    ball(f"Tree{i}C", 0.34 * s, (-0.26 * s, -0.12 * s, 1.15 * s), M["leaf2"], g)
    return g

def lamp(i, x, y, parent):
    cyl(f"Lamp{i}Pole", 0.03, 1.0, (x, y, 0.5), M["dark"], parent, seg=8)
    ball(f"Lamp{i}Light", 0.09, (x, y, 1.05), M["lamp"], parent)

def car(name, x, y, rot, body, parent, long=0.9):
    g = group(name, (x, y, 0.06))
    g.parent = parent
    g.rotation_euler = Euler((0, 0, rot))
    box(name + "Body", (long, 0.42, 0.2), (0, 0, 0.14), body, g)
    box(name + "Cabin", (long * 0.5, 0.36, 0.16), (-0.03, 0, 0.3), M["glass"], g)
    for sx in (-long * 0.3, long * 0.3):
        for sy in (-0.21, 0.21):
            cyl(name + f"Wheel{sx}{sy}", 0.08, 0.05, (sx, sy, 0.04), M["dark"], g, rot=(math.radians(90), 0, 0), seg=12)
    return g

# ---------------------------------------------------------------- base, roads, landscape
Base = group("Base")
slab("PlatformLower", 22.4, 16.4, 4.4, 0.45, (0, 0, -0.95), M["tier"], Base)
slab("PlatformGlow", 21.7, 15.7, 4.1, 0.07, (0, 0, -0.52), M["cyan"], Base)
slab("PlatformTop", 21.4, 15.4, 4.0, 0.46, (0, 0, -0.46), M["base"], Base)

Roads = group("Roads")
ring("RingRoad", 4.5, 3.3, 0.02, (0, 0.4, 0.0), M["road"], Roads)
for nm, size, loc in (("RoadLeft", (6.2, 1.1, 0.02), (-7.3, 0.4, 0.01)), ("RoadRight", (6.2, 1.1, 0.02), (7.3, 0.4, 0.01)),
                      ("RoadFront", (1.3, 4.4, 0.02), (0, -5.3, 0.01)), ("RoadBack", (1.1, 3.6, 0.02), (0, 5.7, 0.01))):
    box(nm, size, loc, M["road"], Roads)
for i in range(5):
    box(f"DashL{i}", (0.5, 0.06, 0.012), (-5.0 - i * 1.1, 0.4, 0.03), M["line"], Roads)
    box(f"DashR{i}", (0.5, 0.06, 0.012), (5.0 + i * 1.1, 0.4, 0.03), M["line"], Roads)
for i in range(4):
    box(f"DashF{i}", (0.06, 0.5, 0.012), (0, -3.7 - i * 1.0, 0.03), M["line"], Roads)
for i in range(6):
    box(f"Crossing{i}", (0.14, 0.7, 0.012), (-0.5 + i * 0.2, -3.3, 0.03), M["line"], Roads)
# Lit pathways along the roads, from the hub outwards. Named so the website can animate them.
for nm, size, loc in (("PathSchool", (5.6, 0.08, 0.03), (-7.0, 0.92, 0.03)), ("PathHotel", (5.6, 0.08, 0.03), (7.0, 0.92, 0.03)),
                      ("PathStore", (5.6, 0.08, 0.03), (-7.0, -0.12, 0.03)), ("PathFactory", (5.6, 0.08, 0.03), (7.0, -0.12, 0.03)),
                      ("PathGate", (0.08, 4.2, 0.03), (0.62, -5.3, 0.03))):
    box(nm, size, loc, M["cyan"], Roads)

Land = group("Landscape")
for nm, w, d, x, y in (("LawnSchool", 8.0, 5.2, -6.2, 4.3), ("LawnHotel", 8.0, 5.2, 6.2, 4.3), ("LawnStore", 8.0, 5.0, -6.2, -3.6), ("LawnFactory", 8.0, 5.0, 6.2, -3.6)):
    slab(nm, w, d, 1.2, 0.06, (x, y, 0.0), M["grass"], Land)
ring("HubLawn", 3.3, 2.75, 0.07, (0, 0.4, 0.0), M["grass"], Land)
trees = [(-9.6, 1.9, 1.0), (-2.9, 6.6, 1.1), (-9.3, 6.3, 0.9), (-2.7, 2.2, 0.9), (2.9, 6.5, 1.0), (9.7, 1.9, 0.9),
         (-9.6, -1.6, 1.0), (-2.8, -1.7, 1.0), (-9.2, -5.6, 0.9), (-2.6, -5.9, 1.1), (2.7, -1.7, 1.0), (9.6, -1.6, 0.9),
         (4.3, -6.3, 1.0), (2.6, -5.9, 0.9), (-4.4, 6.9, 0.8), (-7.6, 1.9, 0.8), (7.4, -1.6, 0.8), (-6.0, -1.6, 0.8)]
for i, (x, y, s) in enumerate(trees):
    tree(i, x, y, Land, s)
for i, (x, y) in enumerate(((9.5, 6.2), (2.9, 2.3), (9.6, 3.9))):
    tree(100 + i, x, y, Land, 1.0, palm=True)
for i, (x, y) in enumerate(((-1.6, -3.4), (1.6, -3.4), (-1.6, -6.9), (1.6, -6.9), (-4.9, 1.2), (4.9, 1.2), (-4.9, -0.4), (4.9, -0.4), (-9.9, 0.4), (9.9, 0.4))):
    lamp(i, x, y, Land)
for i, (x, y, s) in enumerate(((-1.3, -5.0, 0.3), (1.3, -5.0, 0.3), (-3.6, 3.1, 0.28), (3.6, 3.1, 0.28), (-3.5, -2.4, 0.28), (3.5, -2.4, 0.28))):
    ball(f"Bush{i}", s, (x, y, 0.2), M["leaf2"], Land, scale=(1.3, 1, 0.8))

# ---------------------------------------------------------------- 1. school
School = group("School", (-6.2, 4.3, 0.06))
box("SchoolMain", (4.2, 2.2, 1.9), (0.9, 0.9, 0.95), M["white"], School)
box("SchoolMainRoof", (4.4, 2.4, 0.12), (0.9, 0.9, 1.96), M["tier"], School)
box("SchoolWing", (2.0, 1.8, 1.3), (-2.0, 1.1, 0.65), M["white"], School)
box("SchoolWingRoof", (2.2, 2.0, 0.1), (-2.0, 1.1, 1.35), M["tier"], School)
box("SchoolAccent", (0.36, 0.3, 2.1), (-0.95, -0.25, 1.05), M["yellow"], School)
box("SchoolRoofUnit", (0.9, 0.7, 0.3), (1.6, 1.2, 2.17), M["metal"], School)
windows("School", 3.4, 2, (1.1, -0.2, 0.25), School, floor_h=0.8)
windows("SchoolWingWin", 1.6, 1, (-2.0, 0.2, 0.3), School, floor_h=0.9)
box("SchoolCanopy", (1.5, 0.8, 0.08), (1.0, -0.55, 0.92), M["navy"], School)
box("SchoolDoor", (0.8, 0.05, 0.75), (1.0, -0.22, 0.42), M["glass"], School)
box("SchoolSteps", (1.6, 0.5, 0.08), (1.0, -0.6, 0.04), M["tier"], School)
sign("School", "School", 2.0, (1.0, -0.3, 2.45), School)
# sports court and fence
box("Court", (2.6, 1.7, 0.03), (-2.0, -1.35, 0.03), M["court"], School)
box("CourtLineMid", (0.04, 1.7, 0.012), (-2.0, -1.35, 0.05), M["line"], School)
ring("CourtCircle", 0.36, 0.32, 0.012, (-2.0, -1.35, 0.045), M["line"], School, seg=32)
for i in range(9):
    cyl(f"FencePost{i}", 0.02, 0.4, (-3.3 + i * 0.325, -2.25, 0.2), M["metal"], School, seg=6)
box("FenceRail", (2.6, 0.02, 0.03), (-2.0, -2.25, 0.38), M["metal"], School)
# school bus, parked at the kerb
bus = group("SchoolBus", (1.9, -2.6, 0.02))
bus.parent = School
box("BusBody", (1.5, 0.52, 0.48), (0, 0, 0.36), M["yellow"], bus)
box("BusWindows", (1.2, 0.54, 0.16), (0.02, 0, 0.44), M["dark"], bus)
box("BusStripe", (1.52, 0.535, 0.04), (0, 0, 0.24), M["dark"], bus)
for sx in (-0.48, 0.48):
    for sy in (-0.26, 0.26):
        cyl(f"BusWheel{sx}{sy}", 0.1, 0.06, (sx, sy, 0.1), M["dark"], bus, rot=(math.radians(90), 0, 0), seg=12)

# ---------------------------------------------------------------- 2. hotel
Hotel = group("Hotel", (6.2, 4.3, 0.06))
box("HotelMain", (3.6, 2.0, 3.1), (0.4, 1.1, 1.55), M["white"], Hotel)
for f in range(1, 5):
    box(f"HotelBalcony{f}", (3.8, 0.42, 0.07), (0.4, 0.0, 0.74 * f), M["tier"], Hotel)
    box(f"HotelRail{f}", (3.8, 0.03, 0.16), (0.4, -0.2, 0.74 * f + 0.11), M["glass"], Hotel)
windows("Hotel", 3.2, 4, (0.4, 0.1, 0.12), Hotel, floor_h=0.74, cols=6)
box("HotelRoof", (3.8, 2.2, 0.12), (0.4, 1.1, 3.16), M["tier"], Hotel)
box("HotelPenthouse", (1.5, 1.2, 0.6), (0.9, 1.2, 3.52), M["white"], Hotel)
box("HotelPenthouseRoof", (1.7, 1.4, 0.08), (0.9, 1.2, 3.86), M["tier"], Hotel)
box("HotelSide", (0.3, 2.05, 3.3), (-1.55, 1.1, 1.65), M["navy"], Hotel)
box("HotelCanopy", (1.6, 0.9, 0.08), (0.4, -0.55, 0.78), M["navy"], Hotel)
for sx in (-0.3, 1.1):
    cyl(f"HotelColumn{sx}", 0.05, 0.74, (sx, -0.9, 0.37), M["metal"], Hotel, seg=10)
sign("Hotel", "Hotel", 1.9, (0.9, -0.24, 2.6), Hotel)
# pool terrace
slab("PoolDeck", 3.4, 1.9, 0.3, 0.07, (-2.0, -1.45, 0.0), M["white"], Hotel)
slab("PoolWater", 2.3, 1.1, 0.25, 0.05, (-2.2, -1.45, 0.04), M["water"], Hotel)
for i, x in enumerate((-0.75, -0.3)):
    box(f"Lounger{i}", (0.26, 0.7, 0.07), (x, -1.45, 0.14), M["wood"], Hotel)
for i, (x, y) in enumerate(((-3.3, -0.75), (-0.5, -0.65))):
    cyl(f"UmbrellaPole{i}", 0.02, 0.9, (x, y, 0.5), M["metal"], Hotel, seg=6)
    cyl(f"Umbrella{i}", 0.5, 0.22, (x, y, 1.0), M["white"], Hotel, r2=0.02, seg=16)

# ---------------------------------------------------------------- 3. computer store
Store = group("ComputerStore", (-6.2, -3.6, 0.06))
box("StoreFloor", (5.0, 2.6, 0.08), (0.3, 0.8, 0.04), M["tier"], Store)
box("StoreBack", (5.0, 0.12, 1.4), (0.3, 2.04, 0.75), M["white"], Store)
box("StoreSideL", (0.12, 2.6, 1.4), (-2.14, 0.8, 0.75), M["white"], Store)
box("StoreSideR", (0.12, 2.6, 1.4), (2.74, 0.8, 0.75), M["white"], Store)
box("StoreGlass", (4.8, 0.05, 1.25), (0.3, -0.46, 0.7), M["glass"], Store)
for i in range(5):
    box(f"StoreMullion{i}", (0.07, 0.07, 1.3), (-2.1 + i * 1.2, -0.46, 0.72), M["navy"], Store)
box("StoreInterior", (4.7, 2.3, 0.04), (0.3, 0.8, 0.1), M["window"], Store)
for i in range(4):
    box(f"Desk{i}", (0.7, 0.4, 0.3), (-1.6 + i * 1.25, 0.35, 0.26), M["white"], Store)
    box(f"Monitor{i}", (0.42, 0.03, 0.28), (-1.6 + i * 1.25, 0.4, 0.58), M["screen"], Store)
    box(f"Shelf{i}", (0.8, 0.2, 0.9), (-1.6 + i * 1.25, 1.85, 0.55), M["blue"], Store)
box("StoreRoof", (5.3, 2.9, 0.14), (0.3, 0.8, 1.52), M["tier"], Store)
box("StoreFascia", (5.3, 0.14, 0.34), (0.3, -0.62, 1.52), M["wood"], Store)
box("StoreRoofUnit", (1.0, 0.8, 0.26), (1.6, 1.3, 1.72), M["metal"], Store)
sign("Store", "Computer Store", 3.3, (-0.2, -0.72, 2.0), Store, size=0.3)
# parking
box("Parking", (4.6, 1.5, 0.02), (0.3, -1.75, 0.0), M["road"], Store)
for i in range(6):
    box(f"Bay{i}", (0.04, 1.1, 0.012), (-1.7 + i * 0.8, -1.75, 0.02), M["line"], Store)
car("CarWhite", -1.3, -1.75, math.radians(90), M["white"], Store)
car("CarSilver", -0.5, -1.75, math.radians(90), M["metal"], Store)

# ---------------------------------------------------------------- 4. factory
Factory = group("Factory", (6.2, -3.6, 0.06))
box("FactoryHall", (5.0, 2.8, 1.7), (-0.2, 0.9, 0.85), M["white"], Factory)
roof("FactoryRoof", 5.3, 3.1, 0.7, (-0.2, 0.9, 1.7), M["metal"], Factory)
for i in range(11):
    box(f"Corrugation{i}", (0.03, 0.02, 1.6), (-2.6 + i * 0.26, -0.515, 0.85), M["tier"], Factory)
for i, x in enumerate((-1.2, -0.3, 0.6)):
    cyl(f"RoofVent{i}", 0.18, 0.5, (x, 1.5, 2.28), M["metal"], Factory, seg=16)
    cyl(f"RoofVentCap{i}", 0.24, 0.07, (x, 1.5, 2.56), M["dark"], Factory, seg=16)
box("LoadingBay", (1.5, 0.06, 1.2), (-1.3, -0.52, 0.62), M["dark"], Factory)
box("BayInterior", (1.9, 0.05, 1.25), (1.1, -0.5, 0.65), M["window"], Factory)
for i, (x, z) in enumerate(((-1.7, 0.16), (-1.3, 0.16), (-0.9, 0.16), (-1.5, 0.48), (-1.1, 0.48))):
    box(f"Carton{i}", (0.34, 0.34, 0.3), (x, -0.85, z), M["carton"], Factory)
# robot arm seen through the open bay
box("RobotBase", (0.34, 0.34, 0.2), (1.1, -0.85, 0.1), M["dark"], Factory)
box("RobotArm1", (0.14, 0.14, 0.7), (1.1, -0.85, 0.5), M["yellow"], Factory)
box("RobotArm2", (0.7, 0.12, 0.12), (1.35, -0.85, 0.86), M["yellow"], Factory, rot=(0, math.radians(-20), 0))
sign("Factory", "Factory", 2.2, (0.9, -0.62, 1.75), Factory)
# delivery truck
truck = group("Truck", (2.7, -1.75, 0.02))
truck.parent = Factory
box("TruckBox", (1.5, 0.62, 0.75), (-0.2, 0, 0.56), M["white"], truck)
box("TruckCab", (0.5, 0.58, 0.55), (0.84, 0, 0.42), M["white"], truck)
box("TruckWindscreen", (0.06, 0.5, 0.24), (1.08, 0, 0.5), M["glass"], truck)
for sx in (-0.65, 0.8):
    for sy in (-0.3, 0.3):
        cyl(f"TruckWheel{sx}{sy}", 0.12, 0.08, (sx, sy, 0.12), M["dark"], truck, rot=(math.radians(90), 0, 0), seg=12)

# ---------------------------------------------------------------- 5. the IYANEXT hub
Hub = group("Hub", (0, 0.4, 0.0))
cyl("HubPlinth", 2.75, 0.22, (0, 0, 0.11), M["base"], Hub, seg=64)
cyl("HubPlinthTop", 2.45, 0.14, (0, 0, 0.29), M["white"], Hub, seg=64)
for i in range(3):
    box(f"HubStep{i}", (1.5, 0.3, 0.1), (0, -2.55 - i * 0.26, 0.26 - i * 0.09), M["white"], Hub)
cyl("HubCore", 1.5, 2.5, (0, 0, 1.6), M["hubcore"], Hub, seg=48)
ring("HubGlass", 2.1, 2.04, 2.5, (0, 0, 0.36), M["glass"], Hub)
for i in range(16):
    a = i * math.pi / 8
    box(f"HubMullion{i}", (0.07, 0.07, 2.5), (math.cos(a) * 2.1, math.sin(a) * 2.1, 1.61), M["navy"], Hub, rot=(0, 0, a))
cyl("HubFloor", 2.2, 0.1, (0, 0, 1.6), M["white"], Hub, seg=64)
ring("HubBand", 2.75, 2.66, 1.0, (0, 0, 1.5), M["band"], Hub)
ring("HubBandGlowTop", 2.79, 2.64, 0.06, (0, 0, 2.5), M["cyan"], Hub)
ring("HubBandGlowBottom", 2.79, 2.64, 0.06, (0, 0, 1.44), M["cyan"], Hub)
for i, (label, deg) in enumerate((("Software", -132), ("AI", -104), ("Apps", -76), ("Automation", -48))):
    a = math.radians(deg)
    text(f"HubLabel{i}", label, 0.26, (math.cos(a) * 2.78, math.sin(a) * 2.78, 1.92), M["white"], Hub, rot=(math.radians(90), 0, a + math.radians(90)))
cyl("HubRoof", 2.3, 0.2, (0, 0, 2.96), M["white"], Hub, seg=64)
cyl("HubCrown", 1.45, 0.16, (0, 0, 3.14), M["tier"], Hub, seg=64)
ring("HubRoofGlow", 2.32, 2.24, 0.05, (0, 0, 3.06), M["cyan"], Hub)
# The official IYANEXT logo (eagle and wordmark, exactly as supplied) stands on the roof.
image_plane("HubLogo", os.path.join(HERE, "iyanext-logo.png"), 4.3, 4.3 * 636 / 2043, (0, -0.75, 3.95), Hub)
box("HubLogoFootL", (0.08, 0.08, 0.14), (-1.2, -0.75, 3.27), M["metal"], Hub)
box("HubLogoFootR", (0.08, 0.08, 0.14), (1.2, -0.75, 3.27), M["metal"], Hub)

# entrance sign at the front of the platform
Gate = group("Gate", (0, -7.15, 0.0))
box("GateWall", (4.2, 0.3, 0.9), (0, 0, 0.45), M["navy"], Gate)
box("GateGlow", (4.3, 0.34, 0.06), (0, 0, 0.03), M["cyan"], Gate)
text("GateTitle", "IYANEXT", 0.42, (0, -0.17, 0.6), M["white"], Gate)
text("GateSub", "Digital Ecosystem", 0.2, (0, -0.17, 0.25), M["white"], Gate)

# ---------------------------------------------------------------- camera, light, render
world = bpy.data.worlds.new("Studio")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.87, 0.91, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 1.1
scene.world = world
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", 'SUN'))
sun.data.energy, sun.data.angle = 3.4, math.radians(8)
sun.rotation_euler = Euler((math.radians(52), 0, math.radians(-38)))
root.objects.link(sun)
cam = bpy.data.objects.new("Camera", bpy.data.cameras.new("Camera"))
cam.data.type, cam.data.ortho_scale = 'ORTHO', 27.5
cam.location = (0, -30, 24)
cam.rotation_euler = (Vector((0, 0, 0.9)) - Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
root.objects.link(cam)
scene.camera = cam
scene.render.resolution_x, scene.render.resolution_y = 1600, 1000
scene.render.film_transparent = False
try:
    scene.view_settings.view_transform = 'AgX'
except TypeError:
    scene.view_settings.view_transform = 'Filmic'

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "digital-world.blend"))

if os.environ.get("RENDER", "1") == "1":
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = int(os.environ.get("SAMPLES", "48"))
    scene.cycles.use_denoising = True
    scene.render.filepath = os.path.join(HERE, "preview.png")
    bpy.ops.render.render(write_still=True)

# ---------------------------------------------------------------- export for the website
# One mesh per top-level group keeps the file small and the draw calls low.
def join_group(parent):
    parts = [o for o in parent.children_recursive if o.type == 'MESH']
    if not parts:
        return
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    merged = bpy.context.view_layer.objects.active
    merged.name = parent.name + "Mesh"
    world_matrix = merged.matrix_world.copy()
    merged.parent = parent
    merged.matrix_world = world_matrix
    for child in list(parent.children_recursive):
        if child.type == 'EMPTY':
            bpy.data.objects.remove(child)

paths = [o for o in Roads.children if o.name.startswith("Path")]
for p in paths:
    world_matrix = p.matrix_world.copy()
    p.parent = None
    p.matrix_world = world_matrix
for g in (Base, Roads, Land, School, Hotel, Store, Factory, Hub, Gate):
    join_group(g)
bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, "digital-world.glb"), export_format='GLB', export_apply=True,
                          export_cameras=False, export_lights=False, export_yup=True)
print("DONE", sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'), "faces")
