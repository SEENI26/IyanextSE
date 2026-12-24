"""The picture of the restaurant film, rendered from restaurant.blend with Cycles.

Blender -b --factory-startup -P shots.py -- stills            three frames per shot at half size, for checking
Blender -b --factory-startup -P shots.py -- final [A B]       frames A..B (default all) at full size into work/frames
Plan positions are (x, z, y) in metres as in restaurantLayout.json; Blender is (x, -z, y).
"""
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[sys.argv.index("--") + 1:]
FPS = 30
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, "..", "restaurant.blend"))
scene = bpy.context.scene
scene.render.fps = FPS
D = bpy.data.objects


def P(x, z, y=0.0):
    return Vector((x, -z, y))


# name, seconds, camera from (pos, look, lens) to (pos, look, lens), f-stop or None, sky colour, cutaway
SHOTS = [
    ("exterior", 3.5, ((-15.2, 2.6, 1.35), (-6, -0.8, 1.7), 26), ((-9.3, -0.7, 1.5), (-5, -1.1, 1.5), 26), None, (0.30, 0.40, 0.66), False),
    ("dining", 3.0, ((-5.2, -0.9, 1.7), (0.4, 1.9, 0.85), 22), ((-3.7, -0.25, 1.5), (0.6, 1.9, 0.85), 22), None, (0.30, 0.40, 0.66), False),
    ("food", 2.5, ((2.45, 4.05, 1.3), (1.45, 3.0, 0.8), 42), ((0.7, 4.0, 1.18), (1.35, 3.0, 0.8), 42), 2.8, (0.30, 0.40, 0.66), False),
    ("pos", 3.0, ((0.35, -0.7, 1.58), (-1.1, -2.6, 1.3), 42), ((-0.5, -1.7, 1.44), (-1.1, -2.6, 1.3), 48), 4.0, (0.30, 0.40, 0.66), False),
    ("kitchen", 3.5, ((1.9, -0.3, 1.75), (4.0, -4.4, 1.6), 28), ((3.7, -0.75, 2.0), (4.5, -4.44, 2.03), 46), 5.6, (0.30, 0.40, 0.66), False),
    ("overview", 2.0, ((11.2, 12.2, 8.3), (0, 0.35, 1.0), 42), ((9.4, 13.4, 9.0), (0, 0.35, 1.0), 42), None, (0.80, 0.86, 0.93), True),
]
EVENTS = {"door": (1.0, 2.5), "pos_ticket": 10.3, "board_ticket": 13.6}   # seconds on the film's clock


def ease(t):
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- camera
cam_d = bpy.data.cameras.new("film_cam")
cam = bpy.data.objects.new("film_cam", cam_d)
target = bpy.data.objects.new("film_target", None)
scene.collection.objects.link(cam)
scene.collection.objects.link(target)
track = cam.constraints.new("TRACK_TO")
track.target, track.track_axis, track.up_axis = target, "TRACK_NEGATIVE_Z", "UP_Y"
scene.camera = cam
cam_d.dof.focus_object = target
cam_d.sensor_width = 36

world = bpy.data.worlds.new("film_world")
scene.world = world
world.use_nodes = True
nodes, links = world.node_tree.nodes, world.node_tree.links
env = nodes.new("ShaderNodeTexEnvironment")
env.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource("DATAFILES"), "studiolights", "world", "city.exr"))
links.new(env.outputs["Color"], nodes["Background"].inputs["Color"])
nodes["Background"].inputs["Strength"].default_value = 0.4
sky, mix, path = nodes.new("ShaderNodeBackground"), nodes.new("ShaderNodeMixShader"), nodes.new("ShaderNodeLightPath")
links.new(path.outputs["Is Camera Ray"], mix.inputs["Fac"])
links.new(nodes["Background"].outputs["Background"], mix.inputs[1])
links.new(sky.outputs["Background"], mix.inputs[2])
links.new(mix.outputs["Shader"], nodes["World Output"].inputs["Surface"])

hidden = [D["shell"], *D["shell"].children_recursive, D["exterior_set"], *D["exterior_set"].children_recursive]
frame, RANGES = 1, {}
for name, secs, a, b, fstop, colour, cutaway in SHOTS:
    n = round(secs * FPS)
    RANGES[name] = (frame, frame + n - 1)
    for i in range(n):
        k = ease(i / (n - 1))
        f = frame + i
        cam.location = P(*a[0]).lerp(P(*b[0]), k)
        target.location = P(*a[1]).lerp(P(*b[1]), k)
        cam_d.lens = a[2] + (b[2] - a[2]) * k
        cam.keyframe_insert("location", frame=f)
        target.keyframe_insert("location", frame=f)
        cam_d.keyframe_insert("lens", frame=f)
    for f in (frame, frame + n - 1):
        cam_d.dof.use_dof = fstop is not None
        cam_d.dof.aperture_fstop = fstop or 8
        cam_d.dof.keyframe_insert("use_dof", frame=f)
        cam_d.dof.keyframe_insert("aperture_fstop", frame=f)
        sky.inputs["Color"].default_value = (*colour, 1)
        sky.inputs["Color"].keyframe_insert("default_value", frame=f)
        for ob in hidden:
            ob.hide_render = cutaway
            ob.keyframe_insert("hide_render", frame=f)
    frame += n
TOTAL = frame - 1
scene.frame_start, scene.frame_end = 1, TOTAL
for datablock in (cam, target, cam_d, world.node_tree, *hidden):
    ad = datablock.animation_data
    if not ad or not ad.action:
        continue
    for layer in ad.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for fc in bag.fcurves:
                    for kp in fc.keyframe_points:
                        kp.interpolation = "LINEAR" if fc.data_path in ("location", "lens") else "CONSTANT"

# ---------------------------------------------------------------- doors
d0, d1 = (round(t * FPS) + 1 for t in EVENTS["door"])
for name, sign in (("door_a", 1), ("door_b", -1)):
    ob = D[name]
    for i in range(d0, d1 + 1):
        ob.rotation_euler = (0, 0, sign * math.radians(84) * ease((i - d0) / (d1 - d0)))
        ob.keyframe_insert("rotation_euler", frame=i)

# ---------------------------------------------------------------- screens
def screen_material(mat_name, before, after, when):
    m = bpy.data.materials[mat_name]
    nt = m.node_tree
    nt.nodes.clear()
    out, em, mixn = nt.nodes.new("ShaderNodeOutputMaterial"), nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeMix")
    mixn.data_type = "RGBA"
    for slot, file in (("A", before), ("B", after)):
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = bpy.data.images.load(os.path.join(HERE, "work", "tex", file))
        nt.links.new(tex.outputs["Color"], mixn.inputs[slot])
    nt.links.new(mixn.outputs["Result"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    f = round(when * FPS) + 1
    fac, strength = mixn.inputs["Factor"], em.inputs["Strength"]
    for frame_, value, glow in ((1, 0, 2.2), (f - 1, 0, 2.2), (f, 1, 5.0), (f + 9, 1, 2.2)):
        fac.default_value, strength.default_value = value, glow
        fac.keyframe_insert("default_value", frame=frame_)
        strength.keyframe_insert("default_value", frame=frame_)
    for layer in nt.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for fc in bag.fcurves:
                    if "Factor" in fc.data_path or fc.data_path.endswith('inputs[0].default_value'):
                        for kp in fc.keyframe_points:
                            kp.interpolation = "CONSTANT"


screen_material("screen_pos", "pos_a.png", "pos_b.png", EVENTS["pos_ticket"])
screen_material("screen_board", "board_a.png", "board_b.png", EVENTS["board_ticket"])

# ---------------------------------------------------------------- light: late afternoon sun, lamps on
sun = bpy.data.lights.new("sun", "SUN")
sun.energy, sun.angle, sun.color = 4.5, math.radians(2), (1.0, 0.8, 0.6)
so = bpy.data.objects.new("sun", sun)
scene.collection.objects.link(so)
so.rotation_euler = (math.radians(66), 0, math.radians(-104))


def lamp(kind, at, watts, colour, size=0.06, parent=None):
    l = bpy.data.lights.new("film_lamp", kind)
    l.energy, l.color, l.shadow_soft_size = watts, colour, size
    o = bpy.data.objects.new("film_lamp", l)
    scene.collection.objects.link(o)
    o.parent, o.location = parent, at
    return o


for ob in list(D):
    mat = ob.type == "MESH" and ob.data.materials and ob.data.materials[0] and ob.data.materials[0].name
    if mat in ("bulb", "heat_lamp"):
        centre = Vector(ob.bound_box[0]).lerp(Vector(ob.bound_box[6]), 0.5)
        lamp("POINT", centre - Vector((0, 0, 0.08)), 45 if mat == "bulb" else 16, (1, 0.72, 0.42), parent=ob)
for x, z in [(x, z) for x in (-4.6, -1.4, 0.2) for z in (-1.1, 1.8, 3.9)] + [(4.4, 1.6), (4.4, 3.9)]:
    lamp("POINT", P(x, z, 3.05), 9, (1, 0.86, 0.7), 0.1)
for x, z in [(2.3, -2.2), (3.9, -2.2), (5.4, -2.2), (3.9, -3.6)]:
    lamp("POINT", P(x, z, 3.0), 30, (1, 0.96, 0.9), 0.15)
for z in (-2.4, 0.2):
    lamp("POINT", P(-6.42, z, 2.0), 30, (1, 0.8, 0.55), 0.05)
for name, strength in (("sign_lit", 6.0), ("sconce", 9.0), ("downlight", 4.0), ("bulb", 10.0)):
    bpy.data.materials[name].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = strength

# ---------------------------------------------------------------- render
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.get_devices()
for device in prefs.devices:
    device.use = True
scene.cycles.device = "GPU"
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
scene.render.use_persistent_data = True
scene.render.use_motion_blur = False   # blur would smear each cut across two cameras
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = -0.35
scene.render.image_settings.file_format = "PNG"
print("FILM frames", TOTAL, RANGES)

if ARGS[0] == "stills":
    scene.render.resolution_x, scene.render.resolution_y = 640, 360
    scene.cycles.samples = 20
    for name, (a, b) in RANGES.items():
        for tag, f in (("a", a), ("b", (a + b) // 2), ("c", b)):
            scene.frame_set(f)
            scene.render.filepath = os.path.join(HERE, "work", "stills", f"{name}-{tag}.png")
            bpy.ops.render.render(write_still=True)
else:
    # Rendered at 1280 x 720 and enlarged in finish.py: full HD frames would take about three hours.
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.cycles.samples = int(os.environ.get("SAMPLES", "24"))
    a = int(ARGS[1]) if len(ARGS) > 2 else 1
    b = int(ARGS[2]) if len(ARGS) > 2 else TOTAL
    scene.frame_start, scene.frame_end = a, b
    scene.render.use_overwrite = False
    scene.render.filepath = os.path.join(HERE, "work", "frames", "f")
    bpy.ops.render.render(animation=True)
