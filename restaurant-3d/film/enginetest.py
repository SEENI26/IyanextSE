import bpy, math, os, sys, time
from mathutils import Vector
HERE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, "..", "restaurant.blend"))
scene = bpy.context.scene
P = lambda x, z, y=0.0: Vector((x, -z, y))
cam_d = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cam_d); scene.collection.objects.link(cam)
cam.location = P(-5.1, -0.85, 1.75); cam_d.lens = 22
cam.rotation_euler = (P(0.4, 1.9, 0.9) - cam.location).to_track_quat("-Z", "Y").to_euler(); scene.camera = cam
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
n = world.node_tree.nodes; env = n.new("ShaderNodeTexEnvironment")
env.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource("DATAFILES"), "studiolights", "world", "city.exr"))
world.node_tree.links.new(env.outputs["Color"], n["Background"].inputs["Color"]); n["Background"].inputs["Strength"].default_value = 0.8
sun = bpy.data.lights.new("sun", "SUN"); sun.energy = 4; sun.angle = math.radians(2); sun.color = (1, 0.86, 0.7)
so = bpy.data.objects.new("sun", sun); scene.collection.objects.link(so); so.rotation_euler = (math.radians(62), 0, math.radians(-100))
for ob in list(bpy.data.objects):
    if ob.type == "MESH" and ob.data.materials and ob.data.materials[0] and ob.data.materials[0].name in ("bulb", "heat_lamp"):
        l = bpy.data.lights.new("warm", "POINT"); l.energy = 60; l.color = (1, 0.72, 0.42); l.shadow_soft_size = 0.06
        lo = bpy.data.objects.new("warm", l); scene.collection.objects.link(lo); lo.parent = ob
        lo.location = Vector(ob.bound_box[0]).lerp(Vector(ob.bound_box[6]), 0.5) - Vector((0, 0, 0.08))
scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
scene.view_settings.view_transform = "AgX"; scene.view_settings.look = "AgX - Medium High Contrast"
for eng in sys.argv[sys.argv.index("--") + 1:]:
    if eng == "cycles":
        scene.render.engine = "CYCLES"; pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "METAL"; pr.get_devices()
        for d in pr.devices: d.use = True
        scene.cycles.device = "GPU"; scene.cycles.samples = 48; scene.cycles.use_denoising = True; scene.cycles.max_bounces = 6
    else:
        scene.render.engine = "BLENDER_EEVEE"
        try:
            scene.eevee.use_raytracing = True; scene.eevee.taa_render_samples = 24
        except Exception as e: print("EEVEE opt", e)
    scene.render.filepath = os.path.join(HERE, "work", f"test-{eng}.png")
    t = time.time(); bpy.ops.render.render(write_still=True); print("TIMING", eng, round(time.time() - t, 1))
    t = time.time(); bpy.ops.render.render(write_still=True); print("TIMING2", eng, round(time.time() - t, 1))
