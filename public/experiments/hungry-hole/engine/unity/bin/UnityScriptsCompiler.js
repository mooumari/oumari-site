if ( TRACE ) { TRACE( JSON.parse( '["CityBuilder#init","CityBuilder#TypeAt","CityBuilder#MakeGrid","CityBuilder#Rnd","CityBuilder#RR","CityBuilder#Build","CityBuilder#BuildGround","CityBuilder#PaintGround","CityBuilder#Pick","CityBuilder#M","CityBuilder#MakeObject","CityBuilder#DressMan","CityBuilder#GuardModel","CityBuilder#GirlModel","CityBuilder#ThugModel","CityBuilder#RigModel","CityBuilder#Model","CityBuilder#PropMat","CityBuilder#VariantMat","CityBuilder#PersonModel","CityBuilder.Kind#getDefaultValue","CityBuilder.Kind#$ctor1","CityBuilder.Kind#ctor","CityBuilder.Kind#getHashCode","CityBuilder.Kind#equals","CityBuilder.Kind#$clone","CityBuilder.Result#init","Eatable#init","Eatable#XZ#get","Eatable#init","Eatable#LateUpdate","Eatable#Move","Eatable#Animate","Fx#init","Fx#Create","Fx#SoftDot","Fx#Make","Fx#Emit","Fx#LateUpdate","Fx#Draw","Fx#Dust","Fx#Sparkle","Fx#SparkRing","Fx.Layer#init","Fx.Puff#init","GameUI#GameFont#get","GameUI#init","GameUI#Shadow","GameUI#TriangleSprite","GameUI#HeartSprite","GameUI#Create","GameUI#Back","GameUI#HoleSprite","GameUI#Place","GameUI#Anchor","GameUI#Label","GameUI#RoundSprite","GameUI#Size#get","GameUI#init","GameUI#Exclaim","GameUI#SetTarget","GameUI#SetRec","GameUI#BuildRec","GameUI#Build","GameUI#SetCaption","GameUI#SetProgress","GameUI#SetLevel","GameUI#SetBang","GameUI#SetFinger","GameUI#Pop","GameUI#Big","GameUI#ShowEnd","GameUI#Update","GameUI#AnimateEnd","GameUI#ToCanvas","GameUI#Box","HHGame#init","HHGame#Lin","HHGame#Snd","HHGame#CamRight#get","HHGame#CamDown#get","HHGame#init","HHGame#Start","HHGame#Update","HHGame#OverReplay","HHGame#Replay","HHGame#Cta","HHGame#Swallow","HHGame#Capture","HHGame#Scare","HHGame#Traffic","HHGame#Eat","HHGame#Finish","HHGame#ShowEnd","HHGame#ChaseIntro","HHGame#Runner","HHGame#ManSafe","HHGame#ChaseBot","HHGame#Steer","HHGame#MoveHole","HHGame#ReadInput","HHGame#Bot","HHGame#UpdateCamera","HHGame#SetSsao","HHGame#SetupLook","HHGame#UpdateFocus","HHGame#UpdateUI","HHGame#Caption","HHGame#MakeSounds","HHGame#Play","Hole#init","Hole#Create","Hole#init","Hole#Build","Hole#Gulp","Hole#Shockwave","Hole#SetVisible","Hole#Teleport","Hole#Place","MeshKit#Cube#get","MeshKit#init","MeshKit#Hex","MeshKit#ToonDefaults","MeshKit#Mat$1","MeshKit#Mat","MeshKit#Toon","MeshKit#Emissive","MeshKit#TexMat","MeshKit#Part","MeshKit#Box","MeshKit#Cyl","MeshKit#Ball","MeshKit#Frustum","MeshKit#Ico","MeshKit#Disc","MeshKit#Ring","MeshKit#Tube","MeshKit#Quad","MeshKit.Builder#init","MeshKit.Builder#Tri","MeshKit.Builder#Build"]' ) ); }
/**
 * @version 1.0.9833.39396
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*CityBuilder start.*/
    /**
     * @static
     * @abstract
     * @public
     * @class CityBuilder
     */
    Bridge.define("CityBuilder", {
        statics: {
            fields: {
                /**
                 * @static
                 * @public
                 * @memberof CityBuilder
                 * @constant
                 * @default 72
                 * @type number
                 */
                Half: 0,
                Wrap: 0,
                ManModel: null,
                /**
                 * @static
                 * @private
                 * @memberof CityBuilder
                 * @constant
                 * @default -90.0
                 * @type number
                 */
                CarYaw: 0,
                Kinds: null,
                BC: null,
                GC: null,
                Roads: null,
                grid: null,
                Types: null,
                seed: System.Int64(0),
                /**
                 * @static
                 * @public
                 * @memberof CityBuilder
                 * @type boolean
                 */
                GirlHero: false,
                /**
                 * @static
                 * @public
                 * @memberof CityBuilder
                 * @type boolean
                 */
                ThugHero: false,
                People: null,
                TreeProps: null,
                CarProps: null,
                CarModels: null,
                BigCars: null,
                HouseModels: null,
                BuildingModels: null,
                HouseTex: null,
                BuildingTex: null,
                varMats: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CityBuilder#init", this ); }

                    this.Half = 72;
                    this.Wrap = 130;
                    this.ManModel = "character-male-e";
                    this.CarYaw = -90;
                    this.Kinds = function (_o1) {
                            _o1.add("person", new CityBuilder.Kind.$ctor1(0.3, 1.3, 1));
                            _o1.add("cone", new CityBuilder.Kind.$ctor1(0.25, 0.55, 1));
                            _o1.add("trash", new CityBuilder.Kind.$ctor1(0.3, 0.7, 1));
                            _o1.add("hydrant", new CityBuilder.Kind.$ctor1(0.25, 0.6, 1));
                            _o1.add("bench", new CityBuilder.Kind.$ctor1(0.6, 0.7, 2));
                            _o1.add("lamp", new CityBuilder.Kind.$ctor1(0.4, 3.6, 2));
                            _o1.add("tree", new CityBuilder.Kind.$ctor1(0.9, 3.2, 3));
                            _o1.add("car", new CityBuilder.Kind.$ctor1(1.4, 1.3, 5));
                            _o1.add("bus", new CityBuilder.Kind.$ctor1(2.3, 2.6, 8));
                            _o1.add("house", new CityBuilder.Kind.$ctor1(2.2, 4.0, 10));
                            _o1.add("building", new CityBuilder.Kind.$ctor1(3.0, 12.0, 20));
                            _o1.add("tower", new CityBuilder.Kind.$ctor1(4.5, 30.0, 100));
                            return _o1;
                        }(new (System.Collections.Generic.Dictionary$2(System.String,CityBuilder.Kind)).ctor());
                    this.BC = System.Array.init([
                        -27, 
                        -9, 
                        9, 
                        27
                    ], System.Single);
                    this.GC = System.Array.init([
                        -63, 
                        -45, 
                        -27, 
                        -9, 
                        9, 
                        27, 
                        45, 
                        63
                    ], System.Single);
                    this.Roads = System.Array.init([
                        -54, 
                        -36, 
                        -18, 
                        0, 
                        18, 
                        36, 
                        54
                    ], System.Single);
                    this.Types = System.Array.create(null, [
                        [
                            "park", 
                            "tower", 
                            "houses", 
                            "big"
                        ], 
                        [
                            "houses", 
                            "big", 
                            "park", 
                            "houses"
                        ], 
                        [
                            "big", 
                            "houses", 
                            "start", 
                            "park"
                        ], 
                        [
                            "houses", 
                            "park", 
                            "houses", 
                            "big"
                        ]
                    ], System.String, 4, 4);
                    this.seed = System.Int64(7);
                    this.People = System.Array.init([
                        "character-female-a", 
                        "character-female-b", 
                        "character-female-c", 
                        "character-female-d", 
                        "character-female-e", 
                        "character-female-f", 
                        "character-male-a", 
                        "character-male-b", 
                        "character-male-c", 
                        "character-male-d", 
                        "character-male-f", 
                        "character-male-g", 
                        "character-worker"
                    ], System.String);
                    this.TreeProps = System.Array.init(["TreeA", "TreeB"], System.String);
                    this.CarProps = System.Array.init([
                        "CarRed", 
                        "CarYellow", 
                        "CarBlue", 
                        "CarTeal"
                    ], System.String);
                    this.CarModels = System.Array.init([
                        "sedan", 
                        "sedan-sports", 
                        "suv", 
                        "suv-luxury", 
                        "taxi", 
                        "police", 
                        "hatchback-sports", 
                        "van", 
                        "delivery"
                    ], System.String);
                    this.BigCars = System.Array.init([
                        "garbage-truck", 
                        "firetruck", 
                        "ambulance", 
                        "truck", 
                        "delivery-flat"
                    ], System.String);
                    this.HouseModels = System.Array.init([
                        "building-type-a", 
                        "building-type-b", 
                        "building-type-c", 
                        "building-type-d", 
                        "building-type-e", 
                        "building-type-f", 
                        "building-type-g", 
                        "building-type-h", 
                        "building-type-i", 
                        "building-type-j", 
                        "building-type-k", 
                        "building-type-l", 
                        "building-type-m", 
                        "building-type-n", 
                        "building-type-o", 
                        "building-type-p", 
                        "building-type-q", 
                        "building-type-r", 
                        "building-type-s", 
                        "building-type-t", 
                        "building-type-u"
                    ], System.String);
                    this.BuildingModels = System.Array.init([
                        "building-a", 
                        "building-b", 
                        "building-c", 
                        "building-d", 
                        "building-e", 
                        "building-f", 
                        "building-g", 
                        "building-h", 
                        "building-i", 
                        "building-j", 
                        "building-k", 
                        "building-l", 
                        "building-m", 
                        "building-n"
                    ], System.String);
                    this.HouseTex = System.Array.init([
                        null, 
                        "variation-a", 
                        "variation-b", 
                        "variation-c"
                    ], System.String);
                    this.BuildingTex = System.Array.init([
                        null, 
                        "variation-a", 
                        "variation-b"
                    ], System.String);
                    this.varMats = new (System.Collections.Generic.Dictionary$2(System.String,UnityEngine.Material)).ctor();
                }
            },
            methods: {
                /*CityBuilder.TypeAt:static start.*/
                TypeAt: function (zi, xi) {
if ( TRACE ) { TRACE( "CityBuilder#TypeAt", this ); }

                    return CityBuilder.grid.get([zi, xi]);
                },
                /*CityBuilder.TypeAt:static end.*/

                /*CityBuilder.MakeGrid:static start.*/
                MakeGrid: function () {
if ( TRACE ) { TRACE( "CityBuilder#MakeGrid", this ); }

                    CityBuilder.grid = System.Array.create(null, null, System.String, 8, 8);
                    var r = new System.Random.$ctor1(11);
                    var outer = System.Array.init([
                        "houses", 
                        "houses", 
                        "houses", 
                        "big", 
                        "big", 
                        "park"
                    ], System.String);
                    for (var zi = 0; zi < 8; zi = (zi + 1) | 0) {
                        for (var xi = 0; xi < 8; xi = (xi + 1) | 0) {
                            CityBuilder.grid.set([zi, xi], zi >= 2 && zi < 6 && xi >= 2 && xi < 6 ? CityBuilder.Types.get([((zi - 2) | 0), ((xi - 2) | 0)]) : outer[r.Next$1(outer.length)]);
                        }
                    }
                },
                /*CityBuilder.MakeGrid:static end.*/

                /*CityBuilder.Rnd:static start.*/
                Rnd: function () {
if ( TRACE ) { TRACE( "CityBuilder#Rnd", this ); }

                    CityBuilder.seed = CityBuilder.seed.mul(System.Int64(16807)).mod(System.Int64(2147483647));
                    return CityBuilder.seed / 2.14748365E+09;
                },
                /*CityBuilder.Rnd:static end.*/

                /*CityBuilder.RR:static start.*/
                RR: function (a, b) {
if ( TRACE ) { TRACE( "CityBuilder#RR", this ); }

                    return a + CityBuilder.Rnd() * (b - a);
                },
                /*CityBuilder.RR:static end.*/

                /*CityBuilder.Build:static start.*/
                Build: function (root) {
if ( TRACE ) { TRACE( "CityBuilder#Build", this ); }

                    var $t, $t1, $t2, $t3, $t4, $t5, $t6, $t7, $t8, $t9;
                    var Walker = null;
                    var Add = null;
                    CityBuilder.seed = System.Int64(7);
                    CityBuilder.MakeGrid();
                    var res = new CityBuilder.Result();
                    var outerThings = new (System.Collections.Generic.HashSet$1(Eatable)).ctor();
                    var outerMode = false;
                    CityBuilder.BuildGround(root, res);
                    var things = new UnityEngine.GameObject.$ctor2("City").transform;
                    things.SetParent(root, false);


                    var ringUsed = new (System.Collections.Generic.Dictionary$2(UnityEngine.Vector3,System.Collections.Generic.List$1(System.Single))).ctor();
                    var startBlock = false; // walkers there all go the same way, away from the man's path


                    var corners = System.Array.init([new pc.Vec2( -1, -1 ), new pc.Vec2( 1, -1 ), new pc.Vec2( -1, 1 ), new pc.Vec2( 1, 1 )], UnityEngine.Vector2);
                    Add = function (kind, x, z, setup, rot) {
                        var $t;
                        var k = CityBuilder.Kinds.getItem(kind).$clone();






                        var e = CityBuilder.MakeObject(kind, things, Bridge.Int.clip32(CityBuilder.Rnd() * 1000000.0), k.h);
                        e.r = k.r;
                        e.value = k.v;
                        e.heading = ($t = rot, $t != null ? $t : CityBuilder.Rnd() * UnityEngine.Mathf.PI * 2);
                        e.transform.SetPositionAndRotation(new pc.Vec3( x, 0, z ), new pc.Quat().setFromEulerAngles_Unity( 0, e.heading * UnityEngine.Mathf.Rad2Deg, 0 ));
                        !Bridge.staticEquals(setup, null) ? setup(e) : null;
                        e.Move(0);
                        res.all.add(e);
                        if (outerMode) {
                            outerThings.add(e);
                        }
                        return e;
                    };
                    Walker = function (cx, cz, s) {
                        Add("person", 0, 0, function (e) {
                            var d = startBlock ? 1 : CityBuilder.Rnd() < 0.5 ? 1 : -1;
                            if (startBlock) {
                                s = 0.2 + (s % 1.4);
                            }
                            var key = new pc.Vec3( cx, cz, d );
                            var list = { };
                            if (!ringUsed.tryGetValue(key.$clone(), list)) {
                                ringUsed.setItem(key, (list.v = new (System.Collections.Generic.List$1(System.Single)).ctor()));
                            }
                            // keep people on the same ring apart (s goes 0..4 around the block, 0.3 is about 4 m)
                            for (var tries = 0; tries < 12 && list.v.Exists(function (o) {
                                return Math.abs(UnityEngine.Mathf.DeltaAngle(o * 90, s * 90)) < 27;
                            }); tries = (tries + 1) | 0) {
                                s = startBlock ? 0.2 + CityBuilder.Rnd() * 1.4 : CityBuilder.Rnd() * 4;
                            }
                            list.v.add(s);
                            e.moveType = Eatable.MoveType.Ring;
                            e.ringCenter = new pc.Vec2( cx, cz );
                            e.ringS = s;
                            e.dir = d;
                            e.ringHalf = 6.1 + d * 0.3; // two "lanes" on the sidewalk: no head-on bumps
                            e.speed = 1.2 + 0.1 * (Math.abs(Math.round(cx * 7 + cz * 3)) % 3) + (d > 0 ? 0 : 0.07); // same ring + same way = same speed
                        }, void 0);
                    };
                    for (var zi = 0; zi < 4; zi = (zi + 1) | 0) {
                        for (var xi = 0; xi < 4; xi = (xi + 1) | 0) {
                            var type = CityBuilder.Types.get([zi, xi]);
                            var cx = CityBuilder.BC[xi], cz = CityBuilder.BC[zi];
                            if (Bridge.referenceEquals(type, "houses")) {
                                $t = Bridge.getEnumerator(corners);
                                try {
                                    while ($t.moveNext()) {
                                        var c = $t.Current.$clone();
                                        Add("house", cx + c.x * 2.7, cz + c.y * 2.7, null, Math.floor(CityBuilder.Rnd() * 4) * UnityEngine.Mathf.PI / 2);
                                    }
                                } finally {
                                    if (Bridge.is($t, System.IDisposable)) {
                                        $t.System$IDisposable$Dispose();
                                    }
                                }
                                Add("tree", cx, cz, void 0, void 0);
                            }
                            if (Bridge.referenceEquals(type, "big")) {
                                Add("building", cx, cz, null, 0);
                                $t1 = Bridge.getEnumerator(corners);
                                try {
                                    while ($t1.moveNext()) {
                                        var c1 = $t1.Current.$clone();
                                        Add("tree", cx + c1.x * 4.4, cz + c1.y * 4.4, void 0, void 0);
                                    }
                                } finally {
                                    if (Bridge.is($t1, System.IDisposable)) {
                                        $t1.System$IDisposable$Dispose();
                                    }
                                }
                            }
                            if (Bridge.referenceEquals(type, "park")) {
                                for (var i = 0; i < 7; i = (i + 1) | 0) {
                                    Add("tree", cx + CityBuilder.RR(-4.2, 4.2), cz + CityBuilder.RR(-4.2, 4.2), void 0, void 0);
                                }
                                for (var i1 = 0; i1 < 3; i1 = (i1 + 1) | 0) {
                                    Add("bench", cx + CityBuilder.RR(-3.6, 3.6), cz + CityBuilder.RR(-3.6, 3.6), void 0, void 0);
                                }
                                Add("lamp", cx + CityBuilder.RR(-2, 2), cz + CityBuilder.RR(-2, 2), void 0, void 0);
                            }
                            startBlock = Bridge.referenceEquals(type, "start");
                            if (Bridge.referenceEquals(type, "start")) {
                                for (var i2 = 0; i2 < 4; i2 = (i2 + 1) | 0) {
                                    Add("bench", cx + CityBuilder.RR(-3.6, 3.8), cz + CityBuilder.RR(-4, 4), void 0, void 0);
                                }
                                for (var i3 = 0; i3 < 5; i3 = (i3 + 1) | 0) {
                                    Add("trash", cx + CityBuilder.RR(-4, 4.5), cz + CityBuilder.RR(-4.5, 4.5), void 0, void 0);
                                }
                                for (var i4 = 0; i4 < 9; i4 = (i4 + 1) | 0) {
                                    Add("cone", cx + CityBuilder.RR(-4, 4.5), cz + CityBuilder.RR(-4.5, 4.5), void 0, void 0);
                                }
                                for (var i5 = 0; i5 < 3; i5 = (i5 + 1) | 0) {
                                    Add("hydrant", cx + CityBuilder.RR(-4, 4.5), cz + CityBuilder.RR(-4.5, 4.5), void 0, void 0);
                                }
                                Add("lamp", cx - 2, cz, void 0, void 0);
                                Add("lamp", cx + 3, cz - 3, void 0, void 0);
                                // walkers start on the far side, away from the man's sidewalk
                                for (var i6 = 0; i6 < 5; i6 = (i6 + 1) | 0) {
                                    Walker(cx, cz, 0.3 + CityBuilder.Rnd() * 2);
                                }
                            }
                            if (Bridge.referenceEquals(type, "tower")) {
                                res.tower = Add("tower", cx, cz, null, 0);
                                $t2 = Bridge.getEnumerator(corners);
                                try {
                                    while ($t2.moveNext()) {
                                        var c2 = $t2.Current.$clone();
                                        Add("lamp", cx + c2.x * 4.7, cz + c2.y * 4.7, void 0, void 0);
                                    }
                                } finally {
                                    if (Bridge.is($t2, System.IDisposable)) {
                                        $t2.System$IDisposable$Dispose();
                                    }
                                }
                            }
                            for (var i7 = 0; i7 < 3; i7 = (i7 + 1) | 0) {
                                Walker(cx, cz, Bridge.referenceEquals(type, "start") ? 0.3 + CityBuilder.Rnd() * 2 : CityBuilder.Rnd() * 4);
                            }
                            for (var i8 = 0; i8 < 2; i8 = (i8 + 1) | 0) {
                                var side = Math.floor(CityBuilder.Rnd() * 4);
                                var t = CityBuilder.RR(-5.5, 5.5), hh = 6.5;
                                var p = ($t3 = System.Array.init([new pc.Vec2( t, -hh ), new pc.Vec2( hh, t ), new pc.Vec2( t, hh ), new pc.Vec2( -hh, t )], UnityEngine.Vector2))[side].$clone();
                                Add(CityBuilder.Rnd() < 0.5 ? "hydrant" : "trash", cx + p.x, cz + p.y, void 0, void 0);
                            }
                        }
                    }

                    // the outer ring: more city all around, so you never see the end of the world
                    outerMode = true;
                    for (var zi1 = 0; zi1 < 8; zi1 = (zi1 + 1) | 0) {
                        for (var xi1 = 0; xi1 < 8; xi1 = (xi1 + 1) | 0) {
                            if (zi1 >= 2 && zi1 < 6 && xi1 >= 2 && xi1 < 6) {
                                continue;
                            }
                            var type1 = CityBuilder.TypeAt(zi1, xi1);
                            var cx1 = CityBuilder.GC[xi1], cz1 = CityBuilder.GC[zi1];
                            if (Bridge.referenceEquals(type1, "houses")) {
                                $t4 = Bridge.getEnumerator(corners);
                                try {
                                    while ($t4.moveNext()) {
                                        var c3 = $t4.Current.$clone();
                                        Add("house", cx1 + c3.x * 2.7, cz1 + c3.y * 2.7, null, Math.floor(CityBuilder.Rnd() * 4) * UnityEngine.Mathf.PI / 2);
                                    }
                                } finally {
                                    if (Bridge.is($t4, System.IDisposable)) {
                                        $t4.System$IDisposable$Dispose();
                                    }
                                }
                                Add("tree", cx1, cz1, void 0, void 0);
                            }
                            if (Bridge.referenceEquals(type1, "big")) {
                                Add("building", cx1, cz1, null, 0);
                                $t5 = Bridge.getEnumerator(corners);
                                try {
                                    while ($t5.moveNext()) {
                                        var c4 = $t5.Current.$clone();
                                        Add("tree", cx1 + c4.x * 4.4, cz1 + c4.y * 4.4, void 0, void 0);
                                    }
                                } finally {
                                    if (Bridge.is($t5, System.IDisposable)) {
                                        $t5.System$IDisposable$Dispose();
                                    }
                                }
                            }
                            if (Bridge.referenceEquals(type1, "park")) {
                                for (var i9 = 0; i9 < 6; i9 = (i9 + 1) | 0) {
                                    Add("tree", cx1 + CityBuilder.RR(-4.2, 4.2), cz1 + CityBuilder.RR(-4.2, 4.2), void 0, void 0);
                                }
                                Add("bench", cx1 + CityBuilder.RR(-3, 3), cz1 + CityBuilder.RR(-3, 3), void 0, void 0);
                            }
                            for (var i10 = 0; i10 < 2; i10 = (i10 + 1) | 0) {
                                Walker(cx1, cz1, CityBuilder.Rnd() * 4);
                            }
                        }
                    }
                    // traffic on every road, cars spaced out along each lane
                    $t6 = Bridge.getEnumerator(CityBuilder.Roads);
                    try {
                        while ($t6.moveNext()) {
                            var L = $t6.Current;
                            $t7 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                            try {
                                while ($t7.moveNext()) {
                                    var lane = $t7.Current;
                                    for (var axis = 0; axis < 2; axis = (axis + 1) | 0) {
                                        var n = Math.abs(L) < 20 ? 5 : 4; // (the loop is long now, so more cars keep the city busy)
                                        var b0 = CityBuilder.RR(-130.0, CityBuilder.Wrap);
                                        for (var k = 0; k < n; k = (k + 1) | 0) {
                                            var a = b0 + Bridge.Int.mul(k, 2) * CityBuilder.Wrap / n + CityBuilder.RR(-5, 5);
                                            if (a > CityBuilder.Wrap) {
                                                a -= 260.0;
                                            }
                                            var alongZ = { v : axis === 0 };
                                            var dir = { v : alongZ.v ? lane : ((-lane) | 0) };
                                            var big = { v : k === 0 && CityBuilder.Rnd() < 0.3 };
                                            Add(big.v ? "bus" : "car", alongZ.v ? L + lane * 1.1 : a, alongZ.v ? a : L + lane * 1.1, (function ($me, alongZ, dir, big) {
                                                return function (e) {
                                                    e.moveType = Eatable.MoveType.Lane;
                                                    e.laneAlongZ = alongZ.v;
                                                    e.dir = dir.v;
                                                    e.cruise = (e.speed = CityBuilder.RR(4.5, 6.5));
                                                    e.halfLen = big.v ? 2.7 : 1.7;
                                                };
                                            })(this, alongZ, dir, big), void 0);
                                        }
                                    }
                                }
                            } finally {
                                if (Bridge.is($t7, System.IDisposable)) {
                                    $t7.System$IDisposable$Dispose();
                                }
                            }
                        }
                    } finally {
                        if (Bridge.is($t6, System.IDisposable)) {
                            $t6.System$IDisposable$Dispose();
                        }
                    }
                    outerMode = false;
                    for (var i11 = 0; i11 < 14; i11 = (i11 + 1) | 0) {
                        var L1 = ($t8 = System.Array.init([-18, 0, 18], System.Single))[i11 % 3], a1 = CityBuilder.RR(-34, 34), off = (CityBuilder.Rnd() < 0.5 ? -1 : 1) * 2.0;
                        if (i11 % 2 === 1) {
                            Add("cone", L1 + off, a1, void 0, void 0);
                        } else {
                            Add("cone", a1, L1 + off, void 0, void 0);
                        }
                    }
                    startBlock = false;
                    // the hook: the man walks toward the camera; behind him the hole eats these first (he doesn't notice)
                    if (!CityBuilder.ThugHero) {
                        Add("cone", 3.3, 6.0, void 0, void 0);
                        Add("trash", 3.2, 4.9, void 0, void 0);
                        Add("cone", 3.35, 3.8, void 0, void 0);
                    } else {
                        res.kickCone = Add("cone", 3.65, 7.4, void 0, void 0);
                    }
                    res.man = Add("person", 2.9, 7.5, function (e) {
                        e.isMan = true;
                        e.moveType = Eatable.MoveType.Straight;
                        e.straightDir = new pc.Vec2( 0, 1 );
                        e.speed = 1.3;
                    }, void 0);
                    // the man was built before we knew he is the man: give him his orange shirt + coffee
                    CityBuilder.DressMan(res.man);
                    if (CityBuilder.GirlHero || CityBuilder.ThugHero) {
                        // she stands still and dances for her phone
                        res.man.moveType = Eatable.MoveType.None;
                        res.man.walking = false;
                        res.man.speed = 0;
                    }

                    $t9 = Bridge.getEnumerator(res.all);
                    try {
                        while ($t9.moveNext()) {
                            var e = $t9.Current;
                            if (!outerThings.contains(e)) {
                                res.totalValue = (res.totalValue + e.value) | 0;
                            }
                        }
                    } finally {
                        if (Bridge.is($t9, System.IDisposable)) {
                            $t9.System$IDisposable$Dispose();
                        }
                    }
                    return res;
                },
                /*CityBuilder.Build:static end.*/

                /*CityBuilder.BuildGround:static start.*/
                BuildGround: function (root, res) {
if ( TRACE ) { TRACE( "CityBuilder#BuildGround", this ); }

                    var $t, $t1, $t2;
                    var shader = UnityEngine.Shader.Find("HungryHole/GroundStencil");
                    var tex = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Ground"); // painted once in the Editor (fast web start)
                    if (tex == null) {
                        tex = CityBuilder.PaintGround(4096);
                    }
                    var mat = ($t = new UnityEngine.Material.$ctor2(shader), $t.renderQueue = 2001, $t);
                    mat.SetTexture$1("_BaseMap", tex);
                    mat.SetColor$1("_BaseColor", new pc.Color( 1, 1, 1, 1 ));
                    mat.SetFloat$1("_Shade", 0.65);
                    var g = MeshKit.Part(MeshKit.Quad(CityBuilder.Half), root, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), mat);
                    g.name = "Ground";
                    g.GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;

                    var grass = ($t = new UnityEngine.Material.$ctor2(shader), $t.renderQueue = 2001, $t);
                    grass.SetFloat$1("_Shade", 0.65);
                    grass.SetTexture$1("_BaseMap", UnityEngine.Texture2D.whiteTexture);
                    grass.SetColor$1("_BaseColor", MeshKit.Hex("#79c05a"));
                    var o = MeshKit.Part(MeshKit.Quad(300), root, new pc.Vec3( 0, -0.02, 0 ), new pc.Vec3( 1, 1, 1 ), grass);
                    o.name = "OuterGrass";
                    o.GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;

                    // the roads keep going out into the countryside (cars drive off into the haze, not onto the grass)
                    var road = ($t = new UnityEngine.Material.$ctor2(shader), $t.renderQueue = 2001, $t);
                    road.SetFloat$1("_Shade", 0.65);
                    road.SetTexture$1("_BaseMap", UnityEngine.Texture2D.whiteTexture);
                    road.SetColor$1("_BaseColor", MeshKit.Hex("#5c6370"));
                    var len = 228.0, mid = CityBuilder.Half + len / 2;
                    var quad = MeshKit.Quad(1);
                    $t = Bridge.getEnumerator(CityBuilder.Roads);
                    try {
                        while ($t.moveNext()) {
                            var L = $t.Current;
                            $t1 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                            try {
                                while ($t1.moveNext()) {
                                    var s = $t1.Current;
                                    var a = MeshKit.Part(quad, root, new pc.Vec3( L, -0.01, s * mid ), new pc.Vec3( 2, 1, len / 2 ), road);
                                    var b = MeshKit.Part(quad, root, new pc.Vec3( s * mid, -0.01, L ), new pc.Vec3( len / 2, 1, 2 ), road);
                                    $t2 = Bridge.getEnumerator(System.Array.init([a, b], UnityEngine.Transform));
                                    try {
                                        while ($t2.moveNext()) {
                                            var t = $t2.Current;
                                            t.name = "OuterRoad";
                                            t.GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                                        }
                                    } finally {
                                        if (Bridge.is($t2, System.IDisposable)) {
                                            $t2.System$IDisposable$Dispose();
                                        }
                                    }
                                }
                            } finally {
                                if (Bridge.is($t1, System.IDisposable)) {
                                    $t1.System$IDisposable$Dispose();
                                }
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }

                },
                /*CityBuilder.BuildGround:static end.*/

                /*CityBuilder.PaintGround:static start.*/
                PaintGround: function (S) {
if ( TRACE ) { TRACE( "CityBuilder#PaintGround", this ); }

                    var $t, $t1, $t2, $t3;
                    var C = null;
                    var Blend = null;
                    var Rect = null;
                    var X = null;
                    var px = System.Array.init(Bridge.Int.mul(S, S), function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    var P = S / (144.0);




                    X = function (v) {
                        return Math.round((v + CityBuilder.Half) * P);
                    };
                    Rect = function (x0, z0, x1, z1, c) {
                        var a0 = Math.max(0, Math.min(X(UnityEngine.Mathf.Min(x0, x1)), S)), a1 = Math.max(0, Math.min(X(UnityEngine.Mathf.Max(x0, x1)), S));
                        var b0 = Math.max(0, Math.min(X(UnityEngine.Mathf.Min(z0, z1)), S)), b1 = Math.max(0, Math.min(X(UnityEngine.Mathf.Max(z0, z1)), S));
                        for (var y = b0; y < b1; y = (y + 1) | 0) {
                            for (var x = a0; x < a1; x = (x + 1) | 0) {
                                px[((Bridge.Int.mul(y, S) + x) | 0)] = c.$clone();
                            }
                        }
                    };
                    C = function (h) {
                        return UnityEngine.Color32.op_Implicit$1(MeshKit.Hex(h));
                    };

                    Rect(-72.0, -72.0, CityBuilder.Half, CityBuilder.Half, C("#5c6370").$clone());
                    var lot = function (_o1) {
                            _o1.add("houses", "#97d474");
                            _o1.add("big", "#cdc7b8");
                            _o1.add("park", "#7cc95a");
                            _o1.add("start", "#eadcbc");
                            _o1.add("tower", "#d3dae6");
                            return _o1;
                        }(new (System.Collections.Generic.Dictionary$2(System.String,System.String)).ctor());
                    Blend = function (x0, z0, x1, z1, c, a) {
                        var a0 = Math.max(0, Math.min(X(x0), S)), a1 = Math.max(0, Math.min(X(x1), S)), b0 = Math.max(0, Math.min(X(z0), S)), b1 = Math.max(0, Math.min(X(z1), S));
                        for (var y = b0; y < b1; y = (y + 1) | 0) {
                            for (var x = a0; x < a1; x = (x + 1) | 0) {
                                px[((Bridge.Int.mul(y, S) + x) | 0)] = UnityEngine.Color32.Lerp(px[((Bridge.Int.mul(y, S) + x) | 0)], c, a);
                            }
                        }
                    };
                    for (var zi = 0; zi < 8; zi = (zi + 1) | 0) {
                        for (var xi = 0; xi < 8; xi = (xi + 1) | 0) {
                            var cx = CityBuilder.GC[xi], cz = CityBuilder.GC[zi];
                            var type = CityBuilder.TypeAt(zi, xi);
                            Rect(cx - 6.95, cz - 6.95, cx + 6.95, cz + 6.95, C("#b9b4a8").$clone());
                            Rect(cx - 6.8, cz - 6.8, cx + 6.8, cz + 6.8, C("#dcd7cb").$clone());
                            for (var k = -6.8; k < 6.8; k += 1.2) {
                                Rect(cx + k, cz - 6.8, cx + k + 0.05, cz + 6.8, C("#c9c3b6").$clone());
                                Rect(cx - 6.8, cz + k, cx + 6.8, cz + k + 0.05, C("#c9c3b6").$clone());
                            }
                            Rect(cx - 5.5, cz - 5.5, cx + 5.5, cz + 5.5, C(lot.getItem(type)).$clone());
                            if (Bridge.referenceEquals(type, "start") || Bridge.referenceEquals(type, "tower")) {
                                for (var k1 = -5.5; k1 <= 5.5; k1 += 1.1) {
                                    Blend(cx + k1, cz - 5.5, cx + k1 + 0.06, cz + 5.5, new UnityEngine.Color32.$ctor1(0, 0, 0, 255), 0.1);
                                    Blend(cx - 5.5, cz + k1, cx + 5.5, cz + k1 + 0.06, new UnityEngine.Color32.$ctor1(0, 0, 0, 255), 0.1);
                                }
                            }
                            if (Bridge.referenceEquals(type, "park") || Bridge.referenceEquals(type, "houses")) {
                                for (var i = 0; i < 200; i = (i + 1) | 0) {
                                    var x = cx + UnityEngine.Random.Range$1(-5.4, 5.3), z = cz + UnityEngine.Random.Range$1(-5.4, 5.3);
                                    Blend(x, z, x + 0.12, z + 0.12, C("#5fae45").$clone(), 0.5);
                                }
                            }
                        }
                    }
                    $t = Bridge.getEnumerator(CityBuilder.Roads);
                    try {
                        while ($t.moveNext()) {
                            var L = $t.Current;
                            for (var a = -72.0; a < CityBuilder.Half; a += 3) {
                                if (Math.abs(((a + CityBuilder.Half) % 18) - 9) > 6.5) {
                                    continue;
                                }
                                Rect(L - 0.1, a, L + 0.1, a + 1.5, C("#f2f2f2").$clone());
                                Rect(a, L - 0.1, a + 1.5, L + 0.1, C("#f2f2f2").$clone());
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    $t1 = Bridge.getEnumerator(CityBuilder.Roads);
                    try {
                        while ($t1.moveNext()) {
                            var lx = $t1.Current;
                            $t2 = Bridge.getEnumerator(CityBuilder.Roads);
                            try {
                                while ($t2.moveNext()) {
                                    var lz = $t2.Current;
                                    for (var k2 = -1.8; k2 < 1.8; k2 += 0.6) {
                                        Rect(lx + k2, lz - 7.6, lx + k2 + 0.35, lz - 6.3, C("#f4f4f4").$clone());
                                        Rect(lx + k2, lz + 6.3, lx + k2 + 0.35, lz + 7.6, C("#f4f4f4").$clone());
                                        Rect(lz - 7.6, lx + k2, lz - 6.3, lx + k2 + 0.35, C("#f4f4f4").$clone());
                                        Rect(lz + 6.3, lx + k2, lz + 7.6, lx + k2 + 0.35, C("#f4f4f4").$clone());
                                    }
                                }
                            } finally {
                                if (Bridge.is($t2, System.IDisposable)) {
                                    $t2.System$IDisposable$Dispose();
                                }
                            }
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    var tex = ($t3 = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, true), $t3.name = "GroundPaint", $t3.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t3.anisoLevel = 8, $t3);
                    tex.SetPixels32$1(px);
                    tex.Apply$1(true);
                    return tex;
                },
                /*CityBuilder.PaintGround:static end.*/

                /*CityBuilder.Pick:static start.*/
                Pick: function (a, n) {
if ( TRACE ) { TRACE( "CityBuilder#Pick", this ); }

                    return a[Math.abs(n) % a.length];
                },
                /*CityBuilder.Pick:static end.*/

                /*CityBuilder.M:static start.*/
                M: function (hex, s) {
if ( TRACE ) { TRACE( "CityBuilder#M", this ); }

                    if (s === void 0) { s = 0.25; }
                    return MeshKit.Mat(hex, s);
                },
                /*CityBuilder.M:static end.*/

                /*CityBuilder.MakeObject:static start.*/
                MakeObject: function (kind, parent, c, h) {
if ( TRACE ) { TRACE( "CityBuilder#MakeObject", this ); }

                    var $t;
                    var root = new UnityEngine.GameObject.$ctor2(kind);
                    root.transform.SetParent(parent, false);
                    var e = root.AddComponent(Eatable);
                    e.kind = kind;
                    e.h = h;
                    var g = new UnityEngine.GameObject.$ctor2("Visual").transform;
                    g.SetParent(root.transform, false);
                    e.visual = g;

                    switch (kind) {
                        case "person": 
                            CityBuilder.PersonModel(e, g, CityBuilder.Pick(CityBuilder.People, c));
                            break;
                        case "cone": 
                            CityBuilder.Model(g, (c & 1) === 0 ? "Cars/cone" : "Roads/construction-cone", 0.6, CityBuilder.Fit.Height);
                            break;
                        case "lamp": 
                            CityBuilder.Model(g, (c & 1) === 0 ? "Roads/light-square" : "Roads/light-curved", 3.8, CityBuilder.Fit.Height);
                            break;
                        case "tree": 
                            e.h = CityBuilder.Model(g, "Props/" + (CityBuilder.Pick(CityBuilder.TreeProps, c) || ""), (c & 3) === 0 ? 3.0 : 3.7 + (c % 5) * 0.1, CityBuilder.Fit.Height, null, 1, Bridge.Int.mul((c % 4), 90));
                            break;
                        case "car": 
                            e.h = CityBuilder.Model(g, "Props/" + (CityBuilder.Pick(CityBuilder.CarProps, c) || ""), 3.2, CityBuilder.Fit.Length, null, 1, CityBuilder.CarYaw);
                            break;
                        case "bus": 
                            e.h = CityBuilder.Model(g, "Cars/" + (CityBuilder.Pick(CityBuilder.BigCars, c) || ""), 5.4, CityBuilder.Fit.Length);
                            break;
                        case "house": 
                            e.h = CityBuilder.Model(g, "Suburban/" + (CityBuilder.Pick(CityBuilder.HouseModels, c) || ""), 3.9, CityBuilder.Fit.Wide, CityBuilder.Pick(CityBuilder.HouseTex, c >> 4));
                            break;
                        case "building": 
                            e.h = CityBuilder.Model(g, "Commercial/" + (CityBuilder.Pick(CityBuilder.BuildingModels, c) || ""), 4.8, CityBuilder.Fit.Wide, CityBuilder.Pick(CityBuilder.BuildingTex, c >> 4));
                            break;
                        case "tower": 
                            // the giant: a Kenney skyscraper, stretched up to about 30 m
                            e.h = CityBuilder.Model(g, "Commercial/building-skyscraper-c", 6.2, CityBuilder.Fit.Wide, null, 1.75);
                            break;
                        case "trash": 
                            MeshKit.Cyl(g, 0.24, 0.2, 0.6, CityBuilder.M("#3d8b5a"), 0, 0.3, 0);
                            MeshKit.Cyl(g, 0.26, 0.26, 0.06, CityBuilder.M("#2c6b44"), 0, 0.63, 0);
                            break;
                        case "hydrant": 
                            MeshKit.Cyl(g, 0.14, 0.16, 0.45, CityBuilder.M("#e53935"), 0, 0.225, 0);
                            MeshKit.Cyl(g, 0.16, 0.16, 0.06, CityBuilder.M("#b71c1c"), 0, 0.48, 0);
                            MeshKit.Box(g, 0.32, 0.09, 0.09, CityBuilder.M("#b71c1c"), 0, 0.3, 0);
                            break;
                        case "bench": 
                            MeshKit.Box(g, 1.2, 0.08, 0.42, CityBuilder.M("#a0673a"), 0, 0.42, 0);
                            MeshKit.Box(g, 1.2, 0.36, 0.06, CityBuilder.M("#a0673a"), 0, 0.65, -0.19);
                            MeshKit.Box(g, 0.08, 0.42, 0.38, CityBuilder.M("#3a3f4a"), -0.5, 0.21, 0);
                            MeshKit.Box(g, 0.08, 0.42, 0.38, CityBuilder.M("#3a3f4a"), 0.5, 0.21, 0);
                            break;
                    }

                    $t = Bridge.getEnumerator(g.GetComponentsInChildren(UnityEngine.MeshRenderer));
                    try {
                        while ($t.moveNext()) {
                            var r = $t.Current;
                            r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }

                    return e;
                },
                /*CityBuilder.MakeObject:static end.*/

                /*CityBuilder.DressMan:static start.*/
                DressMan: function (man) {
if ( TRACE ) { TRACE( "CityBuilder#DressMan", this ); }

                    var $t;
                    $t = Bridge.getEnumerator(man.visual);
                    try {
                        while ($t.moveNext()) {
                            var t = Bridge.cast($t.Current, UnityEngine.Transform);
                            UnityEngine.Object.Destroy(t.gameObject);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    man.visual.DetachChildren();
                    if (CityBuilder.GirlHero && CityBuilder.GirlModel(man, man.visual)) {
                        return;
                    }
                    if (CityBuilder.ThugHero && CityBuilder.ThugModel(man, man.visual)) {
                        return;
                    }
                    if (!CityBuilder.GuardModel(man, man.visual)) {
                        CityBuilder.PersonModel(man, man.visual, CityBuilder.ManModel);
                    }
                },
                /*CityBuilder.DressMan:static end.*/

                /*CityBuilder.GuardModel:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {Eatable}                  e    
                 * @param   {UnityEngine.Transform}    g
                 * @return  {boolean}
                 */
                GuardModel: function (e, g) {
if ( TRACE ) { TRACE( "CityBuilder#GuardModel", this ); }

                    var anim = CityBuilder.RigModel(e, g, "Meshy/Guard/Guard", "Walking", 1.85);
                    if (UnityEngine.Component.op_Equality(anim, null)) {
                        return false;
                    }
                    e.clipIdle = "Casual_Walk";
                    e.clipWalk = "Walking";
                    e.clipRun = "Running";
                    e.clipStartle = "Zombie_Scream";
                    e.clipFall = "Fall3";
                    e.startleClipStart = 0.45;
                    e.startleFacesHole = false; // he screams at US (the hole is behind him)
                    anim.Play$1("Walking");
                    return true;
                },
                /*CityBuilder.GuardModel:static end.*/

                /*CityBuilder.GirlModel:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {Eatable}                  e    
                 * @param   {UnityEngine.Transform}    g
                 * @return  {boolean}
                 */
                GirlModel: function (e, g) {
if ( TRACE ) { TRACE( "CityBuilder#GirlModel", this ); }

                    var $t;
                    var anim = CityBuilder.RigModel(e, g, "Meshy/Girl/Girl", "Walking", 1.68);
                    if (UnityEngine.Component.op_Equality(anim, null)) {
                        return false;
                    }
                    $t = Bridge.getEnumerator(UnityEngine.Resources.LoadAll(UnityEngine.AnimationClip, "Meshy/Guard/Guard"));
                    try {
                        while ($t.moveNext()) {
                            var c = $t.Current;
                            if (Bridge.referenceEquals(c.name, "Fall3") || Bridge.referenceEquals(c.name, "Zombie_Scream")) {
                                anim.AddClip(c, c.name);
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    e.clipIdle = "Superlove_Pop_Dance";
                    e.clipWalk = "Walking";
                    e.clipRun = "Running";
                    e.clipStartle = "Zombie_Scream";
                    e.clipFall = "Fall3";
                    e.startleClipStart = 0.45;
                    e.startleFacesHole = false; // she screams right into her phone
                    anim.Play$1(e.clipIdle);
                    return true;
                },
                /*CityBuilder.GirlModel:static end.*/

                /*CityBuilder.ThugModel:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {Eatable}                  e    
                 * @param   {UnityEngine.Transform}    g
                 * @return  {boolean}
                 */
                ThugModel: function (e, g) {
if ( TRACE ) { TRACE( "CityBuilder#ThugModel", this ); }

                    var $t;
                    var anim = CityBuilder.RigModel(e, g, "Meshy/Thug/Thug", "Walking", 1.8);
                    if (UnityEngine.Component.op_Equality(anim, null)) {
                        return false;
                    }
                    $t = Bridge.getEnumerator(UnityEngine.Resources.LoadAll(UnityEngine.AnimationClip, "Meshy/Guard/Guard"));
                    try {
                        while ($t.moveNext()) {
                            var c = $t.Current;
                            if (Bridge.referenceEquals(c.name, "Fall3") || Bridge.referenceEquals(c.name, "Zombie_Scream")) {
                                anim.AddClip(c, c.name);
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    e.clipIdle = "High_Kick";
                    e.idleClipStart = 0.45;
                    e.clipWalk = "Running";
                    e.clipRun = "Running";
                    e.clipStartle = "Zombie_Scream";
                    e.clipFall = "Fall3";
                    e.startleClipStart = 0.45;
                    e.startleFacesHole = false;
                    return true;
                },
                /*CityBuilder.ThugModel:static end.*/

                /*CityBuilder.RigModel:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {Eatable}                  e          
                 * @param   {UnityEngine.Transform}    g          
                 * @param   {string}                   path       
                 * @param   {string}                   fitClip    
                 * @param   {number}                   height
                 * @return  {UnityEngine.Animation}
                 */
                RigModel: function (e, g, path, fitClip, height) {
if ( TRACE ) { TRACE( "CityBuilder#RigModel", this ); }

                    var $t;
                    var prefab = UnityEngine.Resources.Load(UnityEngine.GameObject, path);
                    if (UnityEngine.GameObject.op_Equality(prefab, null)) {
                        return null;
                    }
                    var m = UnityEngine.Object.Instantiate$1(UnityEngine.GameObject, prefab, g, false);
                    m.name = prefab.name;
                    var anim = m.GetComponent(UnityEngine.Animation);
                    var smr = m.GetComponentInChildren(UnityEngine.SkinnedMeshRenderer);
                    if (UnityEngine.Component.op_Equality(anim, null) || UnityEngine.Component.op_Equality(smr, null)) {
                        UnityEngine.Object.Destroy(m);
                        return null;
                    }
                    // fitted size, measured once in the Editor in the walking pose (Luna can't bake a skinned mesh)
                    m.transform.localScale = m.transform.localScale.$clone().clone().scale( 1.08498836 * height / 1.85 ); // (measured for the guard at 1.85 m)
                    m.transform.localPosition = new pc.Vec3( 0.0074794, -0.0259549, 0.0815941 ).clone().scale( (height / 1.85) );
                    smr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
                    var sm = smr.sharedMaterials;
                    var rigTex = UnityEngine.Resources.Load(UnityEngine.Texture2D, path); // playable: texture by name (same name as the model)
                    for (var i = 0; i < sm.length; i = (i + 1) | 0) {
                        sm[i] = MeshKit.Toon(sm[i], 0.1, 0.75);
                        sm[i].SetFloat$1("_Wrap", 0.55);
                        if (rigTex != null) {
                            sm[i].SetTexture$1("_BaseMap", rigTex);
                        }
                    }
                    smr.sharedMaterials = sm;
                    e.h = height;
                    e.legs = null;
                    e.arms = null;
                    e.anim = anim;
                    e.rigRoot = m.transform;
                    e.rigHips = smr.rootBone;
                    $t = Bridge.getEnumerator(m.GetComponentsInChildren(UnityEngine.Transform));
                    try {
                        while ($t.moveNext()) {
                            var t = $t.Current;
                            if (System.String.contains(t.name.toLowerCase(),"hips")) {
                                e.rigHips = t;
                                break;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    return anim;
                },
                /*CityBuilder.RigModel:static end.*/

                /*CityBuilder.Model:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {UnityEngine.Transform}    g           
                 * @param   {string}                   path        
                 * @param   {number}                   size        
                 * @param   {number}                   fit         
                 * @param   {string}                   variant     
                 * @param   {number}                   yStretch    
                 * @param   {number}                   yaw
                 * @return  {number}
                 */
                Model: function (g, path, size, fit, variant, yStretch, yaw) {
if ( TRACE ) { TRACE( "CityBuilder#Model", this ); }

                    var $t, $t1, $t2;
                    if (variant === void 0) { variant = null; }
                    if (yStretch === void 0) { yStretch = 1.0; }
                    if (yaw === void 0) { yaw = 0.0; }
                    var prop = System.String.startsWith(path, "Props/");
                    if (prop) {
                        path = (path || "") + "/" + (path.substr(6) || "");
                    }
                    var prefab = UnityEngine.Resources.Load(UnityEngine.GameObject, prop ? path : "Kenney/" + (path || ""));
                    var m = UnityEngine.Object.Instantiate$1(UnityEngine.GameObject, prefab, g, false);
                    m.name = path;
                    if (yaw !== 0) {
                        m.transform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, yaw, 0 ).clone().mul( m.transform.localRotation );
                    }
                    var rs = m.GetComponentsInChildren(UnityEngine.Renderer);
                    var b = new pc.BoundingBox.ctor();
                    var first = true;
                    $t = Bridge.getEnumerator(rs);
                    try {
                        while ($t.moveNext()) {
                            var r = $t.Current;
                            var wb = r.bounds;
                            for (var i = 0; i < 8; i = (i + 1) | 0) {
                                var corner = g.InverseTransformPoint(new pc.Vec3( (i & 1) === 0 ? wb.min.x : wb.max.x, (i & 2) === 0 ? wb.min.y : wb.max.y, (i & 4) === 0 ? wb.min.z : wb.max.z ));
                                if (first) {
                                    b = new pc.BoundingBox( corner.$clone(), pc.Vec3.ZERO.clone().scale( 0.5 ) );
                                    first = false;
                                } else {
                                    b.expandToPoint( corner.$clone() );
                                }
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    var cur = fit === CityBuilder.Fit.Height ? b.halfExtents.$clone().scale( 2 ).y : fit === CityBuilder.Fit.Length ? b.halfExtents.$clone().scale( 2 ).z : UnityEngine.Mathf.Max(b.halfExtents.$clone().scale( 2 ).x, b.halfExtents.$clone().scale( 2 ).z);
                    var s = size / UnityEngine.Mathf.Max(0.001, cur);
                    m.transform.localScale = new pc.Vec3().mul2( m.transform.localScale, new pc.Vec3( s, s * yStretch, s ) );
                    m.transform.localPosition = new pc.Vec3( -b.center.x * s, -b.min.y * s * yStretch, -b.center.z * s );
                    $t1 = Bridge.getEnumerator(rs);
                    try {
                        while ($t1.moveNext()) {
                            var r1 = $t1.Current;
                            r1.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
                            var mats = r1.sharedMaterials;
                            for (var i1 = 0; i1 < mats.length; i1 = (i1 + 1) | 0) {
                                mats[i1] = prop ? CityBuilder.PropMat(path) : CityBuilder.VariantMat(($t2 = System.String.split(path, [47].map(function (i) {{ return String.fromCharCode(i); }})))[0], variant, mats[i1]);
                            }
                            r1.sharedMaterials = mats;
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    return b.halfExtents.$clone().scale( 2 ).y * s * yStretch;
                },
                /*CityBuilder.Model:static end.*/

                /*CityBuilder.PropMat:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {string}                  path
                 * @return  {UnityEngine.Material}
                 */
                PropMat: function (path) {
if ( TRACE ) { TRACE( "CityBuilder#PropMat", this ); }

                    var $t;
                    var mat = { };
                    if (CityBuilder.varMats.tryGetValue(path, mat)) {
                        return mat.v;
                    }
                    var car = System.String.contains(path,"/Car");
                    mat.v = MeshKit.ToonDefaults(($t = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/SoftToon")), $t.name = path, $t));
                    mat.v.SetTexture$1("_BaseMap", UnityEngine.Resources.Load(UnityEngine.Texture2D, path));
                    mat.v.SetFloat$1("_Spec", car ? 0.35 : 0.05);
                    mat.v.SetFloat$1("_Rim", 0.55);
                    if (car) {
                        mat.v.SetFloat$1("_Gloss", 48);
                    }
                    CityBuilder.varMats.setItem(path, mat.v);
                    return mat.v;
                },
                /*CityBuilder.PropMat:static end.*/

                /*CityBuilder.VariantMat:static start.*/
                VariantMat: function (kit, variant, orig) {
if ( TRACE ) { TRACE( "CityBuilder#VariantMat", this ); }

                    var $t;
                    var key = (kit || "") + "/" + (variant || "") + "/" + (orig.name || "");
                    var mat = { };
                    if (!CityBuilder.varMats.tryGetValue(key, mat)) {
                        mat.v = ($t = new UnityEngine.Material.$ctor1(orig), $t.name = key, $t);
                        { // playable: always load the texture by name (textures reached through a model's material come out wrong on the web)
                            var tex = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Kenney/" + (kit || "") + "/Textures/" + ((($t = variant, $t != null ? $t : "colormap")) || ""));
                            if (tex != null) {
                                mat.v.SetTexture$1("_BaseMap", tex);
                            }
                        }
                        // soft "animated movie" look: matte toys, shinier car paint
                        mat.v = MeshKit.Toon(mat.v, Bridge.referenceEquals(kit, "Cars") ? 0.4 : 0.07, Bridge.referenceEquals(kit, "Characters") ? 0.7 : 0.55);
                        if (Bridge.referenceEquals(kit, "Cars")) {
                            mat.v.SetFloat$1("_Gloss", 48);
                        }
                        mat.v.name = key;
                        CityBuilder.varMats.setItem(key, mat.v);
                    }
                    return mat.v;
                },
                /*CityBuilder.VariantMat:static end.*/

                /*CityBuilder.PersonModel:static start.*/
                /**
                 * @static
                 * @private
                 * @this CityBuilder
                 * @memberof CityBuilder
                 * @param   {Eatable}                  e       
                 * @param   {UnityEngine.Transform}    g       
                 * @param   {string}                   name
                 * @return  {void}
                 */
                PersonModel: function (e, g, name) {
if ( TRACE ) { TRACE( "CityBuilder#PersonModel", this ); }

                    CityBuilder.Model(g, "Characters/" + (name || ""), 1.5, CityBuilder.Fit.Height);
                    e.legs = null;
                    e.arms = null;
                    e.anim = g.GetComponentInChildren(UnityEngine.Animation);
                    if (UnityEngine.Component.op_Equality(e.anim, null)) {
                        return;
                    }
                    e.anim.Play$1("idle");
                    e.anim.getItem("walk").time = UnityEngine.Random.value;
                },
                /*CityBuilder.PersonModel:static end.*/


            }
        }
    });
    /*CityBuilder end.*/

    /*CityBuilder+Fit start.*/
    Bridge.define("CityBuilder.Fit", {
        $kind: 1006,
        statics: {
            fields: {
                Height: 0,
                Wide: 1,
                Length: 2
            }
        }
    });
    /*CityBuilder+Fit end.*/

    /*CityBuilder+Kind start.*/
    Bridge.define("CityBuilder.Kind", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CityBuilder.Kind#getDefaultValue", this ); }
 return new CityBuilder.Kind(); }
            }
        },
        fields: {
            r: 0,
            h: 0,
            v: 0
        },
        ctors: {
            $ctor1: function (r, h, v) {
if ( TRACE ) { TRACE( "CityBuilder.Kind#$ctor1", this ); }

                this.$initialize();
                this.r = r;
                this.h = h;
                this.v = v;
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CityBuilder.Kind#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CityBuilder.Kind#getHashCode", this ); }

                var h = Bridge.addHash([1684957515, this.r, this.h, this.v]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CityBuilder.Kind#equals", this ); }

                if (!Bridge.is(o, CityBuilder.Kind)) {
                    return false;
                }
                return Bridge.equals(this.r, o.r) && Bridge.equals(this.h, o.h) && Bridge.equals(this.v, o.v);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CityBuilder.Kind#$clone", this ); }

                var s = to || new CityBuilder.Kind();
                s.r = this.r;
                s.h = this.h;
                s.v = this.v;
                return s;
            }
        }
    });
    /*CityBuilder+Kind end.*/

    /*CityBuilder+Result start.*/
    Bridge.define("CityBuilder.Result", {
        $kind: 1002,
        fields: {
            all: null,
            man: null,
            tower: null,
            kickCone: null,
            totalValue: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CityBuilder.Result#init", this ); }

                this.all = new (System.Collections.Generic.List$1(Eatable)).ctor();
            }
        }
    });
    /*CityBuilder+Result end.*/

    /*Eatable start.*/
    /**
     * @public
     * @class Eatable
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Eatable", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                WrapAt: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Eatable#init", this ); }

                    this.WrapAt = 130.0;
                }
            }
        },
        fields: {
            kind: null,
            r: 0,
            h: 0,
            value: 0,
            isMan: false,
            state: 0,
            loose: false,
            sinking: false,
            wob: 0,
            towardHole: null,
            heading: 0,
            moveType: 0,
            ringCenter: null,
            ringS: 0,
            dir: 0,
            speed: 0,
            ringHalf: 0,
            cruise: 0,
            halfLen: 0,
            laneAlongZ: false,
            straightDir: null,
            walking: false,
            panic: false,
            fleeDir: null,
            spin: 0,
            startle: 0,
            pull: 0,
            fallT: 0,
            tiltVel: 0,
            fallShrink: 0,
            fallHalfW: 0,
            fallCenter: null,
            fallSpeed: 0,
            tilt: 0,
            visual: null,
            legs: null,
            arms: null,
            anim: null,
            animNow: null,
            clipIdle: null,
            clipWalk: null,
            clipRun: null,
            clipStartle: null,
            clipFall: null,
            startleClipStart: 0,
            idleClipStart: 0,
            startleFacesHole: false,
            rigRoot: null,
            rigHips: null,
            hipsY: 0
        },
        props: {
            XZ: {
                get: function () {
if ( TRACE ) { TRACE( "Eatable#XZ#get", this ); }

                    return new pc.Vec2( this.transform.position.x, this.transform.position.z );
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Eatable#init", this ); }

                this.towardHole = new UnityEngine.Vector2();
                this.ringCenter = new UnityEngine.Vector2();
                this.straightDir = new UnityEngine.Vector2();
                this.fleeDir = new UnityEngine.Vector2();
                this.fallCenter = new UnityEngine.Vector3();
                this.state = Eatable.State.Idle;
                this.towardHole = pc.Vec2.UP.clone();
                this.dir = 1;
                this.ringHalf = 6.1;
                this.halfLen = 1.7;
                this.fallShrink = 1;
                this.fallHalfW = -1;
                this.clipIdle = "idle";
                this.clipWalk = "walk";
                this.clipRun = "sprint";
                this.clipStartle = "jump";
                this.clipFall = "fall";
                this.idleClipStart = -1;
                this.startleFacesHole = true;
                this.hipsY = -1;
            }
        },
        methods: {
            /*Eatable.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "Eatable#LateUpdate", this ); }

                if (UnityEngine.Component.op_Equality(this.rigHips, null) || this.state !== Eatable.State.Falling) {
                    return;
                }
                var off = this.visual.InverseTransformPoint(this.rigHips.position);
                if (this.hipsY < 0) {
                    this.hipsY = off.y;
                } // remember the hips height when he started to fall
                off.y -= this.hipsY; // the clip jumps up first: don't let him float above the hole
                this.rigRoot.localPosition = this.rigRoot.localPosition.$clone().sub( off.$clone() );
            },
            /*Eatable.LateUpdate end.*/

            /*Eatable.Move start.*/
            Move: function (dt) {
if ( TRACE ) { TRACE( "Eatable#Move", this ); }

                if (this.state !== Eatable.State.Idle || this.loose) {
                    return;
                }
                var p = this.transform.position.$clone();
                if (this.startle > 0) {
                    // jump in fright, facing the hole
                    this.startle -= dt;
                    if (this.startleFacesHole) {
                        this.heading = Math.atan2(-this.fleeDir.x, -this.fleeDir.y);
                    }
                    this.transform.SetPositionAndRotation(p, new pc.Quat().setFromEulerAngles_Unity( 0, this.heading * UnityEngine.Mathf.Rad2Deg, 0 ));
                    return;
                }
                switch (this.moveType) {
                    case Eatable.MoveType.Ring: 
                        {
                            var RingHalf = this.ringHalf;
                            this.ringS += this.dir * this.speed * dt / (2 * RingHalf);
                            var u = ((this.ringS % 4) + 4) % 4;
                            var e = Math.floor(u);
                            var t = -RingHalf + 2 * RingHalf * (u - e);
                            var x, z, dx, dz;
                            if (e === 0) {
                                x = t;
                                z = -RingHalf;
                                dx = 1;
                                dz = 0;
                            } else if (e === 1) {
                                x = RingHalf;
                                z = t;
                                dx = 0;
                                dz = 1;
                            } else if (e === 2) {
                                x = -t;
                                z = RingHalf;
                                dx = -1;
                                dz = 0;
                            } else {
                                x = -RingHalf;
                                z = -t;
                                dx = 0;
                                dz = -1;
                            }
                            p.x = this.ringCenter.x + x;
                            p.z = this.ringCenter.y + z;
                            this.heading = Math.atan2(dx * this.dir, dz * this.dir);
                            this.walking = true;
                            break;
                        }
                    case Eatable.MoveType.Lane: 
                        if (this.laneAlongZ) {
                            p.z += this.dir * this.speed * dt;
                            if (p.z > Eatable.WrapAt) {
                                p.z -= 260.0;
                            }
                            if (p.z < -130.0) {
                                p.z += 260.0;
                            }
                            this.heading = this.dir > 0 ? 0 : UnityEngine.Mathf.PI;
                        } else {
                            p.x += this.dir * this.speed * dt;
                            if (p.x > Eatable.WrapAt) {
                                p.x -= 260.0;
                            }
                            if (p.x < -130.0) {
                                p.x += 260.0;
                            }
                            this.heading = this.dir > 0 ? 1.57079637 : -1.57079637;
                        }
                        break;
                    case Eatable.MoveType.Flee: 
                        p.x = Math.max(-68, Math.min(p.x + this.fleeDir.x * this.speed * dt, 68));
                        p.z = Math.max(-68, Math.min(p.z + this.fleeDir.y * this.speed * dt, 68));
                        this.heading = Math.atan2(this.fleeDir.x, this.fleeDir.y);
                        this.walking = true;
                        break;
                    case Eatable.MoveType.Straight: 
                        p.x += this.straightDir.x * this.speed * dt;
                        p.z += this.straightDir.y * this.speed * dt;
                        this.heading = Math.atan2(this.straightDir.x, this.straightDir.y);
                        this.walking = true;
                        break;
                }
                this.transform.SetPositionAndRotation(p, new pc.Quat().setFromEulerAngles_Unity( 0, this.heading * UnityEngine.Mathf.Rad2Deg, 0 ));
            },
            /*Eatable.Move end.*/

            /*Eatable.Animate start.*/
            /**
             * @instance
             * @public
             * @this Eatable
             * @memberof Eatable
             * @param   {number}    time    
             * @param   {number}    seed
             * @return  {void}
             */
            Animate: function (time, seed) {
if ( TRACE ) { TRACE( "Eatable#Animate", this ); }

                var $t, $t1, $t2;
                if (UnityEngine.Component.op_Inequality(this.anim, null)) {
                    var want = this.state === Eatable.State.Falling ? this.clipFall : this.startle > 0 ? this.clipStartle : this.panic ? this.clipRun : this.walking ? this.clipWalk : this.clipIdle;
                    if (!Bridge.referenceEquals(want, this.animNow)) {
                        // (web build: a cross-fade into the clip that is already playing left the hero at zero weight = invisible)
                        if (this.animNow == null) {
                            this.anim.Play$1(want);
                        } else {
                            this.anim.CrossFade(want, 0.15);
                        }
                        if (Bridge.referenceEquals(want, this.clipStartle)) {
                            this.anim.getItem(want).time = this.startleClipStart;
                        }
                        if (Bridge.referenceEquals(want, this.clipIdle) && this.idleClipStart >= 0) {
                            this.anim.getItem(want).time = this.idleClipStart;
                        }
                        if (Bridge.referenceEquals(want, this.clipFall) || Bridge.referenceEquals(want, this.clipStartle)) {
                            this.anim.getItem(want).time = Bridge.referenceEquals(want, this.clipStartle) ? this.startleClipStart : 0;
                        }
                        this.animNow = want;
                    }
                }
                if (this.legs != null && this.legs.length === 2) {
                    if (this.state === Eatable.State.Falling) {
                        this.arms[0].localRotation = ($t = new pc.Quat().setFromEulerAngles_Unity( -165, 0, 0 ), this.arms[1].localRotation = $t.$clone(), $t);
                        this.legs[0].localRotation = new pc.Quat().setFromEulerAngles_Unity( 30, 0, 0 );
                        this.legs[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( -30, 0, 0 );
                    } else if (this.panic) {
                        var a = Math.sin(time * 16 + seed) * 45.0;
                        this.legs[0].localRotation = new pc.Quat().setFromEulerAngles_Unity( a, 0, 0 );
                        this.legs[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( -a, 0, 0 );
                        this.arms[0].localRotation = new pc.Quat().setFromEulerAngles_Unity( -160 + Math.sin(time * 20 + seed) * 25, 0, 0 );
                        this.arms[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( -160 - Math.sin(time * 20 + seed) * 25, 0, 0 );
                    } else if (this.walking && !this.loose) {
                        var a1 = Math.sin(time * 9 + seed) * 35.0;
                        this.legs[0].localRotation = new pc.Quat().setFromEulerAngles_Unity( a1, 0, 0 );
                        this.legs[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( -a1, 0, 0 );
                        this.arms[0].localRotation = new pc.Quat().setFromEulerAngles_Unity( -a1 * 0.8, 0, 0 );
                        this.arms[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( this.isMan ? -55 : a1 * 0.8, 0, 0 );
                    } else {
                        this.legs[0].localRotation = ($t1 = ($t2 = pc.Quat.IDENTITY.clone(), this.arms[0].localRotation = $t2.$clone(), $t2), this.legs[1].localRotation = $t1.$clone(), $t1);
                        if (this.isMan) {
                            this.arms[1].localRotation = new pc.Quat().setFromEulerAngles_Unity( -55, 0, 0 );
                        } else {
                            this.arms[1].localRotation = pc.Quat.IDENTITY.clone();
                        }
                    }
                }
                if (this.state === Eatable.State.Falling && this.sinking) {
                    this.visual.localRotation = new pc.Quat().setFromEulerAngles_Unity( Math.sin(time * 23 + seed) * 1.4, 0, Math.cos(time * 19 + seed) * 1.4 );
                }
                if (this.state === Eatable.State.Idle && !this.loose) {
                    var ang = 0;
                    if (this.wob > 0) {
                        ang = Bridge.referenceEquals(this.kind, "tower") ? this.wob * 9.0 + Math.sin(time * 14) * 2.5 * this.wob : Math.sin(time * 25 + seed) * 7.0 * this.wob;
                    }
                    ang += this.pull * 22.0; // leaning into the hole: it's about to go
                    var axis = new pc.Vec3( this.towardHole.y, 0, -this.towardHole.x );
                    this.visual.rotation = ang !== 0 ? new pc.Quat().setFromAxisAngle( axis, ang ).clone().mul( this.transform.rotation ) : this.transform.rotation.$clone();
                    if (Bridge.referenceEquals(this.kind, "tower")) {
                        this.visual.localPosition = new pc.Vec3( 0, -1.5 * this.wob, 0 );
                    }
                }
            },
            /*Eatable.Animate end.*/


        }
    });
    /*Eatable end.*/

    /*Eatable+MoveType start.*/
    Bridge.define("Eatable.MoveType", {
        $kind: 1006,
        statics: {
            fields: {
                None: 0,
                Ring: 1,
                Lane: 2,
                Straight: 3,
                Flee: 4
            }
        }
    });
    /*Eatable+MoveType end.*/

    /*Eatable+State start.*/
    Bridge.define("Eatable.State", {
        $kind: 1006,
        statics: {
            fields: {
                Idle: 0,
                Falling: 1,
                Gone: 2
            }
        }
    });
    /*Eatable+State end.*/

    /*Fx start.*/
    /**
     * @public
     * @class Fx
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Fx", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                SparkColors: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Fx#init", this ); }

                    this.SparkColors = System.Array.init([
                        new pc.Color( 1.0, 0.3, 0.7, 1 ), 
                        new pc.Color( 1.0, 0.85, 0.2, 1 ), 
                        new pc.Color( 1, 1, 1, 1 ), 
                        new pc.Color( 0.55, 0.4, 1.0, 1 ), 
                        new pc.Color( 0.3, 0.9, 1.0, 1 )
                    ], UnityEngine.Color);
                }
            },
            methods: {
                /*Fx.Create:static start.*/
                Create: function (parent) {
if ( TRACE ) { TRACE( "Fx#Create", this ); }

                    var go = new UnityEngine.GameObject.$ctor2("Fx");
                    go.transform.SetParent(parent, false);
                    var fx = go.AddComponent(Fx);
                    fx.dust = fx.Make("Dust", Fx.SoftDot(64, 2.0), 0.05, 600);
                    fx.spark = fx.Make("Sparks", Fx.SoftDot(32, 6.0), 1.6, 600);
                    return fx;
                },
                /*Fx.Create:static end.*/

                /*Fx.SoftDot:static start.*/
                SoftDot: function (s, hardness) {
if ( TRACE ) { TRACE( "Fx#SoftDot", this ); }

                    var $t;
                    var baked = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Dot" + s);
                    if (baked != null) {
                        return baked;
                    }
                    var t = ($t = new UnityEngine.Texture2D.$ctor11(s, s, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    for (var y = 0; y < s; y = (y + 1) | 0) {
                        for (var x = 0; x < s; x = (x + 1) | 0) {
                            var d = new pc.Vec2( x + 0.5, y + 0.5 ).sub( new pc.Vec2( s / 2.0, s / 2.0 ) ).length() / (s / 2.0);
                            t.SetPixel(x, y, new pc.Color( 1, 1, 1, Math.pow(Math.max(0, Math.min(1, 1 - d)), 1 / hardness * 2) ));
                        }
                    }
                    t.Apply();
                    return t;
                },
                /*Fx.SoftDot:static end.*/


            }
        },
        fields: {
            dust: null,
            spark: null
        },
        methods: {
            /*Fx.Make start.*/
            Make: function (name, tex, gravity, max) {
if ( TRACE ) { TRACE( "Fx#Make", this ); }

                var $t;
                var go = new UnityEngine.GameObject.$ctor2(name);
                go.transform.SetParent(this.transform, false);
                var l = ($t = new Fx.Layer(), $t.gravity = gravity, $t.max = max, $t.mesh = new UnityEngine.Mesh.ctor(), $t);
                l.mesh.MarkDynamic();
                go.AddComponent(UnityEngine.MeshFilter).sharedMesh = l.mesh;
                var r = go.AddComponent(UnityEngine.MeshRenderer);
                var mat = ($t = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/Particle")), $t.renderQueue = 3000, $t);
                mat.SetTexture$1("_MainTex", tex);
                r.sharedMaterial = mat;
                r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                r.receiveShadows = false;
                return l;
            },
            /*Fx.Make end.*/

            /*Fx.Emit start.*/
            Emit: function (l, pos, vel, size, life, col) {
if ( TRACE ) { TRACE( "Fx#Emit", this ); }

                var $t;
                if (l.items.Count >= l.max) {
                    l.items.removeAt(0);
                }
                l.items.add(($t = new Fx.Puff(), $t.pos = pos.$clone(), $t.vel = vel.$clone(), $t.size = size, $t.life = life, $t.col = col.$clone(), $t.gravity = l.gravity, $t));
            },
            /*Fx.Emit end.*/

            /*Fx.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "Fx#LateUpdate", this ); }

                var cam = UnityEngine.Camera.main;
                if (UnityEngine.Component.op_Equality(cam, null)) {
                    return;
                }
                var dt = UnityEngine.Time.deltaTime;
                var right = cam.transform.right.$clone().clone().scale( 0.5 ), up = cam.transform.up.$clone().clone().scale( 0.5 );
                this.Draw(this.dust, dt, right.$clone(), up.$clone());
                this.Draw(this.spark, dt, right.$clone(), up.$clone());
            },
            /*Fx.LateUpdate end.*/

            /*Fx.Draw start.*/
            Draw: function (l, dt, right, up) {
if ( TRACE ) { TRACE( "Fx#Draw", this ); }

                var $t;
                l.v.clear();
                l.c.clear();
                l.uv.clear();
                l.tri.clear();
                for (var i = (l.items.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var p = l.items.getItem(i);
                    p.age += dt;
                    if (p.age >= p.life) {
                        l.items.removeAt(i);
                        continue;
                    }
                    p.vel.y -= 9.81 * p.gravity * dt;
                    p.pos = p.pos.$clone().add( p.vel.$clone().clone().scale( dt ) );
                }
                $t = Bridge.getEnumerator(l.items);
                try {
                    while ($t.moveNext()) {
                        var p1 = $t.Current;
                        var k = p1.age / p1.life;
                        // size: .6 -> 1 (at 25%) -> .2 ; alpha: 1 -> .9 (at 50%) -> 0
                        var s = k < 0.25 ? pc.math.lerp(0.6, 1.0, k / 0.25) : pc.math.lerp(1.0, 0.2, (k - 0.25) / 0.75);
                        var a = k < 0.5 ? pc.math.lerp(1.0, 0.9, k / 0.5) : pc.math.lerp(0.9, 0.0, (k - 0.5) / 0.5);
                        s *= p1.size;
                        var col = p1.col.$clone();
                        col.a *= a;
                        var b = l.v.Count;
                        var r = right.$clone().clone().scale( s ), u = up.$clone().clone().scale( s );
                        l.v.add(p1.pos.$clone().sub( r ).sub( u ));
                        l.v.add(p1.pos.$clone().sub( r ).add( u ));
                        l.v.add(p1.pos.$clone().add( r ).add( u ));
                        l.v.add(p1.pos.$clone().add( r ).sub( u ));
                        l.uv.add(new pc.Vec2( 0, 0 ));
                        l.uv.add(new pc.Vec2( 0, 1 ));
                        l.uv.add(new pc.Vec2( 1, 1 ));
                        l.uv.add(new pc.Vec2( 1, 0 ));
                        l.c.add(col.$clone());
                        l.c.add(col.$clone());
                        l.c.add(col.$clone());
                        l.c.add(col.$clone());
                        l.tri.add(b);
                        l.tri.add(((b + 1) | 0));
                        l.tri.add(((b + 2) | 0));
                        l.tri.add(b);
                        l.tri.add(((b + 2) | 0));
                        l.tri.add(((b + 3) | 0));
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                l.mesh.Clear();
                l.mesh.SetVertices(l.v);
                l.mesh.SetUVs(0, l.uv);
                l.mesh.SetColors(l.c);
                l.mesh.SetTriangles(l.tri, 0);
                l.mesh.bounds = new pc.BoundingBox( pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ).clone().scale( 2000 ).scale( 0.5 ) );
            },
            /*Fx.Draw end.*/

            /*Fx.Dust start.*/
            /**
             * @instance
             * @public
             * @this Fx
             * @memberof Fx
             * @param   {UnityEngine.Vector3}    center    
             * @param   {number}                 radius    
             * @param   {number}                 count
             * @return  {void}
             */
            Dust: function (center, radius, count) {
if ( TRACE ) { TRACE( "Fx#Dust", this ); }

                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var a = UnityEngine.Random.value * UnityEngine.Mathf.PI * 2;
                    var dir = new pc.Vec3( Math.cos(a), 0, Math.sin(a) );
                    var g = UnityEngine.Random.Range$1(0.82, 0.95);
                    this.Emit(this.dust, center.$clone().add( dir.$clone().clone().scale( radius ).clone().scale( UnityEngine.Random.Range$1(0.9, 1.1) ) ).add( pc.Vec3.UP.clone().clone().scale( 0.3 ) ), dir.$clone().clone().scale( UnityEngine.Random.Range$1(1.0, 3.0) ).add( pc.Vec3.UP.clone().clone().scale( UnityEngine.Random.Range$1(0.5, 2.5) ) ), UnityEngine.Random.Range$1(0.8, 1.8) * Math.max(0.6, Math.min(radius * 0.35, 2.5)), UnityEngine.Random.Range$1(0.6, 1.1), new pc.Color( g, g * 0.97, g * 0.9, 0.85 ));
                }
            },
            /*Fx.Dust end.*/

            /*Fx.Sparkle start.*/
            /**
             * @instance
             * @public
             * @this Fx
             * @memberof Fx
             * @param   {UnityEngine.Vector3}    center    
             * @param   {number}                 count     
             * @param   {number}                 power
             * @return  {void}
             */
            Sparkle: function (center, count, power) {
if ( TRACE ) { TRACE( "Fx#Sparkle", this ); }

                if (power === void 0) { power = 1.0; }
                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var dir = UnityEngine.Random.insideUnitSphere.$clone();
                    dir.y = Math.abs(dir.y) + 0.8;
                    this.Emit(this.spark, center.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.2 ) ), dir.clone().normalize().$clone().clone().scale( UnityEngine.Random.Range$1(4.0, 9.0) ).clone().scale( power ), UnityEngine.Random.Range$1(0.18, 0.4) * Math.sqrt(power), UnityEngine.Random.Range$1(0.5, 0.9), Fx.SparkColors[UnityEngine.Random.Range(0, Fx.SparkColors.length)]);
                }
            },
            /*Fx.Sparkle end.*/

            /*Fx.SparkRing start.*/
            /**
             * @instance
             * @public
             * @this Fx
             * @memberof Fx
             * @param   {UnityEngine.Vector3}    center    
             * @param   {number}                 radius    
             * @param   {number}                 count
             * @return  {void}
             */
            SparkRing: function (center, radius, count) {
if ( TRACE ) { TRACE( "Fx#SparkRing", this ); }

                for (var i = 0; i < count; i = (i + 1) | 0) {
                    var a = i * UnityEngine.Mathf.PI * 2 / count;
                    var dir = new pc.Vec3( Math.cos(a), 0, Math.sin(a) );
                    this.Emit(this.spark, center.$clone().add( dir.$clone().clone().scale( radius ) ).add( pc.Vec3.UP.clone().clone().scale( 0.3 ) ), dir.$clone().clone().scale( UnityEngine.Random.Range$1(6.0, 10.0) ).add( pc.Vec3.UP.clone().clone().scale( UnityEngine.Random.Range$1(4.0, 8.0) ) ), UnityEngine.Random.Range$1(0.3, 0.55), UnityEngine.Random.Range$1(0.6, 1.0), Fx.SparkColors[i % Fx.SparkColors.length]);
                }
            },
            /*Fx.SparkRing end.*/


        }
    });
    /*Fx end.*/

    /*Fx+Layer start.*/
    Bridge.define("Fx.Layer", {
        $kind: 1002,
        fields: {
            items: null,
            mesh: null,
            gravity: 0,
            max: 0,
            v: null,
            c: null,
            uv: null,
            tri: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Fx.Layer#init", this ); }

                this.items = new (System.Collections.Generic.List$1(Fx.Puff)).ctor();
                this.v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                this.c = new (System.Collections.Generic.List$1(UnityEngine.Color)).ctor();
                this.uv = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                this.tri = new (System.Collections.Generic.List$1(System.Int32)).ctor();
            }
        }
    });
    /*Fx+Layer end.*/

    /*Fx+Puff start.*/
    Bridge.define("Fx.Puff", {
        $kind: 1002,
        fields: {
            pos: null,
            vel: null,
            size: 0,
            life: 0,
            age: 0,
            gravity: 0,
            col: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Fx.Puff#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.vel = new UnityEngine.Vector3();
                this.col = new UnityEngine.Color();
            }
        }
    });
    /*Fx+Puff end.*/

    /*GameUI start.*/
    /**
     * @public
     * @class GameUI
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("GameUI", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Pink: null,
                Ink: null,
                font: null
            },
            props: {
                /**
                 * @static
                 * @private
                 * @readonly
                 * @memberof GameUI
                 * @function GameFont
                 * @type TMPro.TMP_FontAsset
                 */
                GameFont: {
                    get: function () {
if ( TRACE ) { TRACE( "GameUI#GameFont#get", this ); }

                        if (GameUI.font == null) {
                            // Playable: the font atlas is made once in the Editor (the web can't build fonts at runtime).
                            GameUI.font = UnityEngine.Resources.Load(TMPro.TMP_FontAsset, "Fonts/LilitaSDF");
                        }
                        return GameUI.font;
                    }
                }
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "GameUI#init", this ); }

                    this.Pink = new UnityEngine.Color();
                    this.Ink = new UnityEngine.Color();
                    this.Pink = new pc.Color( 1.0, 0.25, 0.64, 1 );
                    this.Ink = new pc.Color( 0.17, 0.04, 0.25, 1 );
                }
            },
            methods: {
                /*GameUI.Shadow:static start.*/
                Shadow: function (t) {
if ( TRACE ) { TRACE( "GameUI#Shadow", this ); }

                    var m = t.fontMaterial;
                    m.EnableKeyword(TMPro.ShaderUtilities.Keyword_Underlay);
                    m.SetColor(TMPro.ShaderUtilities.ID_UnderlayColor, new pc.Color( 0, 0, 0, 0.45 ));
                    m.SetFloat(TMPro.ShaderUtilities.ID_UnderlayOffsetY, -0.9);
                    m.SetFloat(TMPro.ShaderUtilities.ID_UnderlayOffsetX, 0.25);
                    m.SetFloat(TMPro.ShaderUtilities.ID_UnderlaySoftness, 0.15);
                },
                /*GameUI.Shadow:static end.*/

                /*GameUI.TriangleSprite:static start.*/
                TriangleSprite: function () {
if ( TRACE ) { TRACE( "GameUI#TriangleSprite", this ); }

                    var $t;
                    {
                        var b = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Triangle");
                        if (b != null) {
                            return UnityEngine.Sprite.Create(b, new UnityEngine.Rect.$ctor1(0, 0, b.width, b.height), new pc.Vec2( 0.5, 0.5 ));
                        }
                    }
                    var S = 64;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var fx = (x + 0.5) / S, fy = (y + 0.5) / S; // point at the bottom
                            var half = fy * 0.5;
                            var a = Math.max(0, Math.min(1, (half - Math.abs(fx - 0.5)) * S * 0.7));
                            tex.SetPixel(x, y, new pc.Color( 1, 1, 1, a ));
                        }
                    }
                    tex.Apply();
                    return UnityEngine.Sprite.Create(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ));
                },
                /*GameUI.TriangleSprite:static end.*/

                /*GameUI.HeartSprite:static start.*/
                /**
                 * @static
                 * @private
                 * @this GameUI
                 * @memberof GameUI
                 * @return  {UnityEngine.Sprite}
                 */
                HeartSprite: function () {
if ( TRACE ) { TRACE( "GameUI#HeartSprite", this ); }

                    var $t;
                    {
                        var b = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Heart");
                        if (b != null) {
                            return UnityEngine.Sprite.Create(b, new UnityEngine.Rect.$ctor1(0, 0, b.width, b.height), new pc.Vec2( 0.5, 0.5 ));
                        }
                    }
                    var S = 128;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var a = 0;
                            for (var sy = 0; sy < 3; sy = (sy + 1) | 0) {
                                for (var sx = 0; sx < 3; sx = (sx + 1) | 0) {
                                    var px = ((x + (sx + 0.5) / 3.0) / S * 2 - 1) * 1.3, py = ((y + (sy + 0.5) / 3.0) / S * 2 - 1) * 1.3 + 0.15;
                                    var q = px * px + py * py - 1;
                                    if (q * q * q - px * px * py * py * py <= 0) {
                                        a += 0.111111112;
                                    }
                                }
                            }
                            tex.SetPixel(x, y, new pc.Color( 1, 1, 1, a ));
                        }
                    }
                    tex.Apply();
                    return UnityEngine.Sprite.Create(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ));
                },
                /*GameUI.HeartSprite:static end.*/

                /*GameUI.Create:static start.*/
                Create: function () {
if ( TRACE ) { TRACE( "GameUI#Create", this ); }

                    var go = new UnityEngine.GameObject.$ctor2("UI");
                    var ui = go.AddComponent(GameUI);
                    ui.Build();
                    return ui;
                },
                /*GameUI.Create:static end.*/

                /*GameUI.Back:static start.*/
                /**
                 * @static
                 * @private
                 * @this GameUI
                 * @memberof GameUI
                 * @param   {number}    k
                 * @return  {number}
                 */
                Back: function (k) {
if ( TRACE ) { TRACE( "GameUI#Back", this ); }

                    if (k <= 0) {
                        return 0;
                    }
                    if (k >= 1) {
                        return 1;
                    }
                    var c1 = 2.2, c3 = 3.2;
                    var x = k - 1;
                    return 1 + c3 * x * x * x + c1 * x * x;
                },
                /*GameUI.Back:static end.*/

                /*GameUI.HoleSprite:static start.*/
                /**
                 * @static
                 * @private
                 * @this GameUI
                 * @memberof GameUI
                 * @return  {UnityEngine.Sprite}
                 */
                HoleSprite: function () {
if ( TRACE ) { TRACE( "GameUI#HoleSprite", this ); }

                    var $t;
                    {
                        var b = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/HoleIcon");
                        if (b != null) {
                            return UnityEngine.Sprite.Create(b, new UnityEngine.Rect.$ctor1(0, 0, b.width, b.height), new pc.Vec2( 0.5, 0.5 ));
                        }
                    }
                    var S = 512;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    var inner = new pc.Color( 0.04, 0.01, 0.07, 1 ), edge = new pc.Color( 0.33, 0.1, 0.5, 1 ), rim = new pc.Color( 1.0, 0.25, 0.64, 1 );
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var dx = (x + 0.5) / S * 2 - 1, dy = (y + 0.5) / S * 2 - 1, d = Math.sqrt(dx * dx + dy * dy);
                            // tilt the "inside" light a bit so it looks like a hole, not a flat disc (and the spin shows)
                            var lit = Math.max(0, Math.min(1, 0.5 + dy * 0.5 + dx * 0.2));
                            var c = new UnityEngine.Color();
                            if (d < 0.78) {
                                c = pc.Color.lerp( inner, edge, Math.pow(d / 0.78, 2.2) * (0.5 + lit * 0.7) );
                            } else {
                                if (d < 0.84) {
                                    c = pc.Color.lerp( rim, new pc.Color( 1, 1, 1, 1 ), (1 - Math.abs(d - 0.81) / 0.03) * 0.35 );
                                } else {
                                    var g = 1 - (d - 0.84) / 0.16;
                                    c = new pc.Color( rim.r, rim.g, rim.b, Math.max(0, Math.min(1, g)) * Math.max(0, Math.min(1, g)) * 0.7 );
                                }
                            }
                            if (d < 0.84) {
                                var aa = Math.max(0, Math.min(1, (0.84 - d) * S * 0.5));
                                c.a = UnityEngine.Mathf.Max(aa, 0);
                                if (aa < 1) {
                                    c = pc.Color.lerp( new pc.Color( rim.r, rim.g, rim.b, 0.7 ), c, aa );
                                }
                            }
                            tex.SetPixel(x, y, c);
                        }
                    }
                    tex.Apply();
                    return UnityEngine.Sprite.Create(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ));
                },
                /*GameUI.HoleSprite:static end.*/

                /*GameUI.Place:static start.*/
                Place: function (rt, p) {
if ( TRACE ) { TRACE( "GameUI#Place", this ); }

                    rt.anchoredPosition = p.$clone();
                    return true;
                },
                /*GameUI.Place:static end.*/

                /*GameUI.Anchor:static start.*/
                Anchor: function (rt, anchor, pos, size, pivot) {
if ( TRACE ) { TRACE( "GameUI#Anchor", this ); }

                    var $t;
                    if (pivot === void 0) { pivot = null; }
                    rt.anchorMin = (rt.anchorMax = anchor.$clone(), anchor.$clone());
                    rt.pivot = ($t = pivot, $t != null ? $t : new pc.Vec2( 0.5, 0.5 ));
                    rt.anchoredPosition = pos.$clone();
                    rt.sizeDelta = size.$clone();
                },
                /*GameUI.Anchor:static end.*/

                /*GameUI.Label:static start.*/
                Label: function (parent, text, size, c) {
if ( TRACE ) { TRACE( "GameUI#Label", this ); }

                    var $t;
                    var go = new UnityEngine.GameObject.$ctor3("Text", UnityEngine.RectTransform);
                    go.transform.SetParent(parent, false);
                    var t = go.AddComponent(TMPro.TextMeshProUGUI);
                    if (GameUI.GameFont != null) {
                        t.font = GameUI.GameFont;
                    }
                    t.text = text;
                    t.fontSize = size;
                    t.color = c.$clone();
                    t.alignment = TMPro.TextAlignmentOptions.Center;
                    t.fontStyle = TMPro.FontStyles.Normal;
                    t.raycastTarget = false;
                    t.enableWordWrapping = false;
                    var rt = t.rectTransform$1;
                    rt.anchorMin = pc.Vec2.ZERO.clone();
                    rt.anchorMax = pc.Vec2.ONE.clone();
                    rt.offsetMin = ($t = pc.Vec2.ZERO.clone(), rt.offsetMax = $t.$clone(), $t);
                    return t;
                },
                /*GameUI.Label:static end.*/

                /*GameUI.RoundSprite:static start.*/
                /**
                 * @static
                 * @private
                 * @this GameUI
                 * @memberof GameUI
                 * @return  {UnityEngine.Sprite}
                 */
                RoundSprite: function () {
if ( TRACE ) { TRACE( "GameUI#RoundSprite", this ); }

                    var $t;
                    {
                        var b = UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Round");
                        if (b != null) {
                            return UnityEngine.Sprite.Create$4(b, new UnityEngine.Rect.$ctor1(0, 0, b.width, b.height), new pc.Vec2( 0.5, 0.5 ), 100, 0, UnityEngine.SpriteMeshType.FullRect, new pc.Vec4( 31, 31, 31, 31 ));
                        }
                    }
                    var S = 64;
                    var R = 30;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var cx = Math.max(R, Math.min(x + 0.5, 34.0)), cy = Math.max(R, Math.min(y + 0.5, 34.0));
                            var d = new pc.Vec2( x + 0.5, y + 0.5 ).sub( new pc.Vec2( cx, cy ) ).length();
                            tex.SetPixel(x, y, new pc.Color( 1, 1, 1, Math.max(0, Math.min(1, R - d + 0.5)) ));
                        }
                    }
                    tex.Apply();
                    return UnityEngine.Sprite.Create$4(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ), 100, 0, UnityEngine.SpriteMeshType.FullRect, new pc.Vec4( 31, 31, 31, 31 ));
                },
                /*GameUI.RoundSprite:static end.*/


            }
        },
        fields: {
            exclaims: null,
            canvasRect: null,
            captionBox: null,
            barRoot: null,
            barFill: null,
            lvlBox: null,
            bang: null,
            finger: null,
            endPanel: null,
            captionText: null,
            barText: null,
            lvlText: null,
            timerText: null,
            endTitle: null,
            endSub: null,
            endButtonText: null,
            captionGroup: null,
            barGroup: null,
            round: null,
            pops: null,
            OnEndButton: null,
            big: null,
            bigLife: 0,
            capPunch: 0,
            barPunch: 0,
            lvlPunch: 0,
            lastPct: 0,
            lastCap: null,
            lastLvl: 0,
            endDisc: null,
            endTitleRt: null,
            endSubRt: null,
            endBtn: null,
            endFinger: null,
            endLogo: null,
            endIcon: null,
            ReplayButton: null,
            OnReplay: null,
            endLogoOnly: false,
            endBg: null,
            endT: 0,
            rec: null,
            recHeart: null,
            recGroup: null,
            recDot: null,
            recTime: null,
            recLikes: null,
            heart: null,
            heartT: 0,
            likes: 0,
            hearts: null,
            mark: null,
            markText: null,
            markT: 0
        },
        props: {
            Size: {
                get: function () {
if ( TRACE ) { TRACE( "GameUI#Size#get", this ); }

                    return this.canvasRect.rect.size.$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameUI#init", this ); }

                this.exclaims = new (System.Collections.Generic.List$1(System.ValueTuple$5(UnityEngine.Transform,UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single,System.Single))).ctor();
                this.pops = new (System.Collections.Generic.List$1(System.ValueTuple$3(UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single))).ctor();
                this.bigLife = 9;
                this.lastCap = "";
                this.lastLvl = -1;
                this.endT = -1;
                this.likes = 1284;
                this.hearts = new (System.Collections.Generic.List$1(System.ValueTuple$4(UnityEngine.RectTransform,UnityEngine.UI.Image,System.Single,System.Single))).ctor();
            }
        },
        methods: {
            /*GameUI.Exclaim start.*/
            Exclaim: function (target, delay) {
if ( TRACE ) { TRACE( "GameUI#Exclaim", this ); }

                var $t;
                if (this.exclaims.Count >= 12) {
                    return;
                }
                var t = GameUI.Label(this.transform, "!", 110, new pc.Color( 1.0, 0.2, 0.25, 1 ));
                t.outlineWidth = 0.3;
                t.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 1, 1, 1, 1 ));
                var rt = t.rectTransform$1;
                rt.anchorMin = ($t = pc.Vec2.ZERO.clone(), rt.anchorMax = $t.$clone(), $t);
                rt.sizeDelta = new pc.Vec2( 80, 130 );
                rt.localScale = pc.Vec3.ZERO.clone();
                this.exclaims.add(new (System.ValueTuple$5(UnityEngine.Transform,UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Int32,System.Single)).$ctor1(target, rt, t, 0, delay));
            },
            /*GameUI.Exclaim end.*/

            /*GameUI.SetTarget start.*/
            /**
             * @instance
             * @public
             * @this GameUI
             * @memberof GameUI
             * @param   {boolean}                show     
             * @param   {UnityEngine.Vector3}    world    
             * @param   {string}                 label
             * @return  {void}
             */
            SetTarget: function (show, world, label) {
if ( TRACE ) { TRACE( "GameUI#SetTarget", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(this.mark, null)) {
                    if (!show) {
                        return;
                    }
                    this.mark = new UnityEngine.GameObject.$ctor3("Target", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                    this.mark.SetParent(this.transform, false);
                    this.mark.anchorMin = ($t = pc.Vec2.ZERO.clone(), this.mark.anchorMax = $t.$clone(), $t);
                    this.mark.sizeDelta = new pc.Vec2( 360, 200 );
                    var pill = this.Box("Pill", this.mark, new pc.Color( 1.0, 0.22, 0.3, 1 ));
                    GameUI.Anchor(pill, new pc.Vec2( 0.5, 1 ), new pc.Vec2( 0, -40 ), new pc.Vec2( 330, 84 ));
                    this.markText = GameUI.Label(pill, "", 54, new pc.Color( 1, 1, 1, 1 ));
                    this.markText.outlineWidth = 0.2;
                    this.markText.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 0.45, 0, 0.08, 1 ));
                    var arrow = new UnityEngine.GameObject.$ctor4("Arrow", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                    arrow.SetParent(this.mark, false);
                    GameUI.Anchor(arrow, new pc.Vec2( 0.5, 1 ), new pc.Vec2( 0, -122 ), new pc.Vec2( 70, 56 ));
                    var ai = arrow.GetComponent(UnityEngine.UI.Image);
                    ai.sprite = GameUI.TriangleSprite();
                    ai.color = new pc.Color( 1.0, 0.22, 0.3, 1 );
                    ai.raycastTarget = false;
                }
                this.markT = show ? this.markT + HHGame.RealDt : 0;
                var p = { v : new UnityEngine.Vector2() };
                var vis = this.ToCanvas(world, p);
                var on = show && vis;
                this.mark.gameObject.SetActive(on);
                if (!on) {
                    return;
                }
                this.markText.text = label;
                this.mark.pivot = new pc.Vec2( 0.5, 0 );
                this.mark.anchoredPosition = p.v.$clone().add( new pc.Vec2( 0, Math.abs(Math.sin(HHGame.RealTime * 7)) * 22 - 40 ) );
                this.mark.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back(Math.max(0, Math.min(1, this.markT / 0.35))) );
            },
            /*GameUI.SetTarget end.*/

            /*GameUI.SetRec start.*/
            SetRec: function (show, time, hearting) {
if ( TRACE ) { TRACE( "GameUI#SetRec", this ); }

                if (UnityEngine.Component.op_Equality(this.rec, null)) {
                    if (!show) {
                        return;
                    }
                    this.BuildRec();
                }
                this.recGroup.alpha = UnityEngine.Mathf.MoveTowards(this.recGroup.alpha, show ? 1 : 0, HHGame.RealDt * 5);
                this.rec.gameObject.SetActive(this.recGroup.alpha > 0.01 || show);
                this.recDot.enabled = time - Math.floor(time / 1.0) * 1.0 < 0.6;
                var s = Math.floor(time);
                this.recTime.text = System.String.format("0:{0:00}", [Bridge.box(s, System.Int32)]);
                if (hearting) {
                    this.heartT -= HHGame.RealDt;
                    if (this.heartT <= 0) {
                        this.heartT = UnityEngine.Random.Range$1(0.07, 0.16);
                        this.likes += UnityEngine.Random.Range(3, 19);
                        var go = new UnityEngine.GameObject.$ctor4("Heart", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                        var rt = go.GetComponent(UnityEngine.RectTransform);
                        rt.SetParent(this.rec, false);
                        GameUI.Anchor(rt, new pc.Vec2( 1, 0 ), this.recHeart.anchoredPosition.$clone().add( new pc.Vec2( 0, 40 ) ), pc.Vec2.ONE.clone().scale( UnityEngine.Random.Range(70, 110) ));
                        var img = go.GetComponent(UnityEngine.UI.Image);
                        img.sprite = this.heart;
                        img.raycastTarget = false;
                        img.color = pc.Color.hsvToRGB( UnityEngine.Random.Range$1(0.88, 1.02) % 1, UnityEngine.Random.Range$1(0.55, 0.85), 1, true );
                        this.hearts.add(new (System.ValueTuple$4(UnityEngine.RectTransform,UnityEngine.UI.Image,System.Int32,System.Single)).$ctor1(rt, img, 0, UnityEngine.Random.Range$1(0.0, 6.3)));
                    }
                }
                this.recLikes.text = this.likes >= 1000 ? (System.Single.format((this.likes / 1000.0), "0.0") || "") + "K" : Bridge.toString(Bridge.Int.clip32(this.likes));
                var dt = HHGame.RealDt;
                for (var i = (this.hearts.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var rt1 = { };
                    var img1 = { };
                    var life = { };
                    var wob = { };
                    Bridge.Deconstruct(this.hearts.getItem(i).$clone(), rt1, img1, life, wob);
                    life.v += dt;
                    rt1.v.anchoredPosition = rt1.v.anchoredPosition.$clone().add( new pc.Vec2( Math.sin(life.v * 5 + wob.v) * 90 * dt - 40 * dt, 420 * dt ) );
                    var k = life.v / 1.6;
                    rt1.v.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( UnityEngine.Mathf.Min(1, life.v * 6) );
                    var c = img1.v.color.$clone();
                    c.a = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
                    img1.v.color = c.$clone();
                    if (life.v > 1.6) {
                        UnityEngine.MonoBehaviour.Destroy(rt1.v.gameObject);
                        this.hearts.removeAt(i);
                    } else {
                        this.hearts.setItem(i, new (System.ValueTuple$4(UnityEngine.RectTransform,UnityEngine.UI.Image,System.Single,System.Single)).$ctor1(rt1.v, img1.v, life.v, wob.v));
                    }
                }
            },
            /*GameUI.SetRec end.*/

            /*GameUI.BuildRec start.*/
            BuildRec: function () {
if ( TRACE ) { TRACE( "GameUI#BuildRec", this ); }

                var $t;
                this.heart = GameUI.HeartSprite();
                this.rec = new UnityEngine.GameObject.$ctor3("Rec", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                this.rec.SetParent(this.transform, false);
                this.rec.SetAsFirstSibling();
                this.rec.anchorMin = pc.Vec2.ZERO.clone();
                this.rec.anchorMax = pc.Vec2.ONE.clone();
                this.rec.offsetMin = ($t = pc.Vec2.ZERO.clone(), this.rec.offsetMax = $t.$clone(), $t);
                this.recGroup = this.rec.gameObject.AddComponent(UnityEngine.CanvasGroup);
                this.recGroup.alpha = 1;
                this.recGroup.blocksRaycasts = false;

                // top: red "REC" pill with a blinking dot and the clock
                var pill = this.Box("RecPill", this.rec, new pc.Color( 0, 0, 0, 0.35 ));
                GameUI.Anchor(pill, new pc.Vec2( 0.5, 1 ), new pc.Vec2( 0, -110 ), new pc.Vec2( 300, 84 ));
                var dot = new UnityEngine.GameObject.$ctor4("Dot", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                dot.SetParent(pill, false);
                GameUI.Anchor(dot, new pc.Vec2( 0, 0.5 ), new pc.Vec2( 48, 0 ), new pc.Vec2( 34, 34 ));
                this.recDot = dot.GetComponent(UnityEngine.UI.Image);
                this.recDot.sprite = this.round;
                this.recDot.color = new pc.Color( 1.0, 0.18, 0.25, 1 );
                this.recDot.raycastTarget = false;
                var rl = GameUI.Label(pill, "REC", 46, new pc.Color( 1, 1, 1, 1 ));
                rl.rectTransform$1.offsetMin = new pc.Vec2( 76, 0 );
                rl.rectTransform$1.offsetMax = new pc.Vec2( -120, 0 );
                rl.alignment = TMPro.TextAlignmentOptions.Left;
                this.recTime = GameUI.Label(pill, "0:00", 46, new pc.Color( 1, 1, 1, 1 ));
                this.recTime.rectTransform$1.offsetMin = new pc.Vec2( 170, 0 );
                this.recTime.rectTransform$1.offsetMax = new pc.Vec2( -24, 0 );
                this.recTime.alignment = TMPro.TextAlignmentOptions.Right;

                // right side: a big heart with the like counter (hearts float up from it while she dances)
                this.recHeart = new UnityEngine.GameObject.$ctor4("HeartBtn", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                this.recHeart.SetParent(this.rec, false);
                GameUI.Anchor(this.recHeart, new pc.Vec2( 1, 0 ), new pc.Vec2( -90, 640 ), new pc.Vec2( 120, 120 ));
                var hi = this.recHeart.GetComponent(UnityEngine.UI.Image);
                hi.sprite = this.heart;
                hi.color = new pc.Color( 1, 1, 1, 1 );
                hi.raycastTarget = false;
                var lk = new UnityEngine.GameObject.$ctor3("Likes", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                lk.SetParent(this.rec, false);
                GameUI.Anchor(lk, new pc.Vec2( 1, 0 ), new pc.Vec2( -90, 550 ), new pc.Vec2( 220, 70 ));
                this.recLikes = GameUI.Label(lk, "", 50, new pc.Color( 1, 1, 1, 1 ));
                GameUI.Shadow(this.recLikes);

                // bottom left: her name + a caption, like a posted clip
                var nm = new UnityEngine.GameObject.$ctor3("Name", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                nm.SetParent(this.rec, false);
                GameUI.Anchor(nm, new pc.Vec2( 0, 0 ), new pc.Vec2( 40, 330 ), new pc.Vec2( 800, 80 ), new pc.Vec2( 0, 0.5 ));
                var nt = GameUI.Label(nm, "@mia.dances", 58, new pc.Color( 1, 1, 1, 1 ));
                nt.alignment = TMPro.TextAlignmentOptions.Left;
                GameUI.Shadow(nt);
                var cp = new UnityEngine.GameObject.$ctor3("Cap", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                cp.SetParent(this.rec, false);
                GameUI.Anchor(cp, new pc.Vec2( 0, 0 ), new pc.Vec2( 40, 260 ), new pc.Vec2( 900, 70 ), new pc.Vec2( 0, 0.5 ));
                var ct = GameUI.Label(cp, "new dance, first try!! #dance", 44, new pc.Color( 1, 1, 1, 1 ));
                ct.alignment = TMPro.TextAlignmentOptions.Left;
                GameUI.Shadow(ct);
            },
            /*GameUI.BuildRec end.*/

            /*GameUI.Build start.*/
            Build: function () {
if ( TRACE ) { TRACE( "GameUI#Build", this ); }

                var $t, $t1, $t2, $t3, $t4, $t5, $t6, $t7, $t8;
                var canvas = this.gameObject.AddComponent(UnityEngine.Canvas);
                canvas.renderMode = UnityEngine.RenderMode.ScreenSpaceOverlay;
                canvas.enabled = UnityEngine.PlayerPrefs.GetInt(HHGame.NoUiKey, 0) === 0; // "clean" video: hide all UI
                var scaler = this.gameObject.AddComponent(UnityEngine.UI.CanvasScaler);
                scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
                scaler.referenceResolution = new pc.Vec2( 1080, 1920 );
                scaler.matchWidthOrHeight = 0;
                this.gameObject.AddComponent(UnityEngine.UI.GraphicRaycaster);
                this.canvasRect = Bridge.cast(this.transform, UnityEngine.RectTransform);
                if (UnityEngine.MonoBehaviour.op_Equality(UnityEngine.Object.FindObjectOfType(UnityEngine.EventSystems.EventSystem), null)) {
                    new UnityEngine.GameObject.$ctor4("EventSystem", [UnityEngine.EventSystems.EventSystem, UnityEngine.EventSystems.StandaloneInputModule]);
                }

                this.round = GameUI.RoundSprite();

                // caption: big chunky words with a thick outline and a shadow (no box)
                this.captionBox = new UnityEngine.GameObject.$ctor3("Caption", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                this.captionBox.SetParent(this.transform, false);
                GameUI.Anchor(this.captionBox, new pc.Vec2( 0.5, 1 ), new pc.Vec2( 0, -330 ), new pc.Vec2( 1040, 170 ));
                this.captionText = GameUI.Label(this.captionBox, "", 92, new pc.Color( 1, 1, 1, 1 ));
                this.captionText.outlineWidth = 0.3;
                this.captionText.outlineColor = UnityEngine.Color32.op_Implicit$1(GameUI.Ink.$clone());
                GameUI.Shadow(this.captionText);
                this.captionGroup = this.captionBox.gameObject.AddComponent(UnityEngine.CanvasGroup);

                // progress: hole icon + chunky bar + big percent
                this.barRoot = new UnityEngine.GameObject.$ctor3("Top", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                this.barRoot.SetParent(this.transform, false);
                GameUI.Anchor(this.barRoot, new pc.Vec2( 0.5, 1 ), new pc.Vec2( 0, -130 ), new pc.Vec2( 940, 110 ));
                this.barGroup = this.barRoot.gameObject.AddComponent(UnityEngine.CanvasGroup);
                this.barGroup.alpha = 0;
                var frame = this.Box("BarFrame", this.barRoot, new pc.Color( 1, 1, 1, 1 ));
                GameUI.Anchor(frame, new pc.Vec2( 0, 0.5 ), new pc.Vec2( 70, 0 ), new pc.Vec2( 660, 66 ), new pc.Vec2( 0, 0.5 ));
                var bg = this.Box("BarBg", frame, GameUI.Ink);
                bg.anchorMin = pc.Vec2.ZERO.clone();
                bg.anchorMax = pc.Vec2.ONE.clone();
                bg.offsetMin = new pc.Vec2( 7, 7 );
                bg.offsetMax = new pc.Vec2( -7, -7 );
                this.barFill = this.Box("Fill", bg, GameUI.Pink);
                this.barFill.anchorMin = new pc.Vec2( 0, 0 );
                this.barFill.anchorMax = new pc.Vec2( 0, 1 );
                this.barFill.pivot = new pc.Vec2( 0, 0.5 );
                this.barFill.offsetMin = new pc.Vec2( 4, 4 );
                this.barFill.offsetMax = new pc.Vec2( 4, -4 );
                var shine = this.Box("Shine", this.barFill, new pc.Color( 1, 1, 1, 0.28 ));
                shine.anchorMin = new pc.Vec2( 0, 0.55 );
                shine.anchorMax = new pc.Vec2( 1, 0.92 );
                shine.offsetMin = new pc.Vec2( 8, 0 );
                shine.offsetMax = new pc.Vec2( -8, 0 );
                var barLabel = GameUI.Label(bg, "CITY EATEN", 30, new pc.Color( 1, 1, 1, 1 ));
                barLabel.outlineWidth = 0.25;
                barLabel.outlineColor = UnityEngine.Color32.op_Implicit$1(GameUI.Ink.$clone());
                var icon = new UnityEngine.GameObject.$ctor4("HoleIcon", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                icon.SetParent(this.barRoot, false);
                icon.GetComponent(UnityEngine.UI.Image).sprite = GameUI.HoleSprite();
                icon.GetComponent(UnityEngine.UI.Image).raycastTarget = false;
                GameUI.Anchor(icon, new pc.Vec2( 0, 0.5 ), new pc.Vec2( 0, 0 ), new pc.Vec2( 150, 150 ), new pc.Vec2( 0, 0.5 ));
                this.barText = GameUI.Label(this.barRoot, "0%", 76, new pc.Color( 1, 1, 1, 1 ));
                this.barText.outlineWidth = 0.3;
                this.barText.outlineColor = UnityEngine.Color32.op_Implicit$1(GameUI.Ink.$clone());
                GameUI.Shadow(this.barText);
                this.barText.alignment = TMPro.TextAlignmentOptions.Left;
                this.barText.rectTransform$1.anchorMin = ($t = new pc.Vec2( 0, 0.5 ), this.barText.rectTransform$1.anchorMax = $t.$clone(), $t);
                this.barText.rectTransform$1.pivot = new pc.Vec2( 0, 0.5 );
                this.barText.rectTransform$1.sizeDelta = new pc.Vec2( 220, 110 );
                this.barText.rectTransform$1.anchoredPosition = new pc.Vec2( 748, 0 );
                var tbox = this.Box("Timer", this.barRoot, GameUI.Ink);
                GameUI.Anchor(tbox, new pc.Vec2( 0.5, 0 ), new pc.Vec2( 0, -60 ), new pc.Vec2( 170, 76 ));
                this.timerText = GameUI.Label(tbox, "60", 52, new pc.Color( 1, 1, 1, 1 ));

                // level badge over the hole: white frame, pink inside
                this.lvlBox = this.Box("Level", this.transform, new pc.Color( 1, 1, 1, 1 ));
                this.lvlBox.anchorMin = ($t1 = pc.Vec2.ZERO.clone(), this.lvlBox.anchorMax = $t1.$clone(), $t1);
                this.lvlBox.pivot = new pc.Vec2( 0.5, 0 );
                this.lvlBox.sizeDelta = new pc.Vec2( 190, 78 );
                var lvlIn = this.Box("In", this.lvlBox, GameUI.Pink);
                lvlIn.anchorMin = pc.Vec2.ZERO.clone();
                lvlIn.anchorMax = pc.Vec2.ONE.clone();
                lvlIn.offsetMin = new pc.Vec2( 6, 6 );
                lvlIn.offsetMax = new pc.Vec2( -6, -6 );
                this.lvlText = GameUI.Label(lvlIn, "LV 1", 46, new pc.Color( 1, 1, 1, 1 ));
                this.lvlText.outlineWidth = 0.25;
                this.lvlText.outlineColor = UnityEngine.Color32.op_Implicit$1(GameUI.Ink.$clone());

                // "!" over the man
                this.bang = new UnityEngine.GameObject.$ctor3("Bang", UnityEngine.RectTransform).GetComponent(UnityEngine.RectTransform);
                this.bang.SetParent(this.transform, false);
                this.bang.anchorMin = ($t2 = pc.Vec2.ZERO.clone(), this.bang.anchorMax = $t2.$clone(), $t2);
                this.bang.sizeDelta = new pc.Vec2( 120, 160 );
                var bt = GameUI.Label(this.bang, "!", 170, new pc.Color( 1.0, 0.2, 0.25, 1 ));
                bt.outlineWidth = 0.3;
                bt.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 1, 1, 1, 1 ));
                GameUI.Shadow(bt);

                // finger
                var fgo = new UnityEngine.GameObject.$ctor4("Finger", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                this.finger = fgo.GetComponent(UnityEngine.RectTransform);
                this.finger.SetParent(this.transform, false);
                var img = fgo.GetComponent(UnityEngine.UI.Image);
                img.sprite = UnityEngine.Resources.Load(UnityEngine.Sprite, "HandPointer");
                img.raycastTarget = false;
                this.finger.anchorMin = ($t3 = pc.Vec2.ZERO.clone(), this.finger.anchorMax = $t3.$clone(), $t3);
                this.finger.sizeDelta = new pc.Vec2( 230, 230 );
                this.finger.pivot = new pc.Vec2( 0.1171875, 0.8828125 );

                // end card: dark screen, glowing hole logo, bouncing title, pulsing button, tapping finger
                this.endPanel = this.Box("End", this.transform, new pc.Color( 0.05, 0.02, 0.1, 0 ));
                this.endPanel.anchorMin = pc.Vec2.ZERO.clone();
                this.endPanel.anchorMax = pc.Vec2.ONE.clone();
                this.endPanel.offsetMin = ($t4 = pc.Vec2.ZERO.clone(), this.endPanel.offsetMax = $t4.$clone(), $t4);
                this.endBg = this.endPanel.GetComponent(UnityEngine.UI.Image);
                this.endBg.sprite = null;
                var disc = new UnityEngine.GameObject.$ctor4("HoleLogo", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                this.endDisc = disc.GetComponent(UnityEngine.RectTransform);
                this.endDisc.SetParent(this.endPanel, false);
                var dimg = disc.GetComponent(UnityEngine.UI.Image);
                dimg.sprite = GameUI.HoleSprite();
                dimg.raycastTarget = false;
                GameUI.Anchor(this.endDisc, new pc.Vec2( 0.5, 0.6 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 900, 900 ));
                this.endTitle = GameUI.Label(this.endPanel, "", 160, new pc.Color( 1, 1, 1, 1 ));
                this.endTitle.fontStyle = TMPro.FontStyles.Bold;
                this.endTitleRt = this.endTitle.rectTransform$1;
                this.endTitleRt.anchorMin = ($t5 = new pc.Vec2( 0.5, 0.62 ), this.endTitleRt.anchorMax = $t5.$clone(), $t5);
                this.endTitleRt.sizeDelta = new pc.Vec2( 1000, 400 );
                this.endTitle.outlineWidth = 0.2;
                this.endTitle.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 0.55, 0.05, 0.33, 1 ));
                this.endTitle.lineSpacing = -20;
                this.endSub = GameUI.Label(this.endPanel, "", 52, new pc.Color( 1, 1, 1, 1 ));
                this.endSubRt = this.endSub.rectTransform$1;
                this.endSubRt.anchorMin = ($t6 = new pc.Vec2( 0.5, 0.455 ), this.endSubRt.anchorMax = $t6.$clone(), $t6);
                this.endSubRt.sizeDelta = new pc.Vec2( 900, 200 );
                this.endBtn = this.Box("Button", this.endPanel, new pc.Color( 0.17, 0.78, 0.3, 1 ));
                GameUI.Anchor(this.endBtn, new pc.Vec2( 0.5, 0.3 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 660, 170 ));
                var bo = this.endBtn.gameObject.AddComponent(UnityEngine.UI.Outline);
                bo.effectColor = new pc.Color( 0.05, 0.35, 0.1, 1 );
                bo.effectDistance = new pc.Vec2( 0, -10 );
                this.endButtonText = GameUI.Label(this.endBtn, "PLAY NOW", 72, new pc.Color( 1, 1, 1, 1 ));
                this.endButtonText.fontStyle = TMPro.FontStyles.Bold;
                this.endButtonText.outlineWidth = 0.15;
                this.endButtonText.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 0.05, 0.35, 0.1, 1 ));
                this.endBtn.gameObject.AddComponent(UnityEngine.UI.Button).onClick.AddListener(Bridge.fn.bind(this, function () {
                    !Bridge.staticEquals(this.OnEndButton, null) ? this.OnEndButton() : null;
                }));
                // replay: a smaller purple button under PLAY NOW
                this.ReplayButton = this.Box("Replay", this.endPanel, new pc.Color( 0.42, 0.2, 0.78, 1 ));
                GameUI.Anchor(this.ReplayButton, new pc.Vec2( 0.5, 0.185 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 420, 120 ));
                var ro = this.ReplayButton.gameObject.AddComponent(UnityEngine.UI.Outline);
                ro.effectColor = GameUI.Ink.$clone();
                ro.effectDistance = new pc.Vec2( 0, -8 );
                var replayText = GameUI.Label(this.ReplayButton, "REPLAY", 56, new pc.Color( 1, 1, 1, 1 ));
                replayText.fontStyle = TMPro.FontStyles.Bold;
                replayText.outlineWidth = 0.15;
                replayText.outlineColor = UnityEngine.Color32.op_Implicit$1(GameUI.Ink.$clone());
                this.ReplayButton.gameObject.AddComponent(UnityEngine.UI.Button).onClick.AddListener(Bridge.fn.bind(this, function () {
                    !Bridge.staticEquals(this.OnReplay, null) ? this.OnReplay() : null;
                }));
                var fgo2 = new UnityEngine.GameObject.$ctor4("EndFinger", [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                this.endFinger = fgo2.GetComponent(UnityEngine.RectTransform);
                this.endFinger.SetParent(this.endPanel, false);
                var fimg = fgo2.GetComponent(UnityEngine.UI.Image);
                fimg.sprite = UnityEngine.Resources.Load(UnityEngine.Sprite, "HandPointer");
                fimg.raycastTarget = false;
                this.endFinger.anchorMin = ($t7 = new pc.Vec2( 0.5, 0.3 ), this.endFinger.anchorMax = $t7.$clone(), $t7);
                this.endFinger.sizeDelta = new pc.Vec2( 230, 230 );
                this.endFinger.pivot = new pc.Vec2( 0.1171875, 0.8828125 );
                // the game's real logo + app icon (Resources/Brand). If they are missing, the drawn hole + title stay.
                var logo = UnityEngine.Resources.Load(UnityEngine.Sprite, "Brand/Logo");
                if (logo != null) {
                    this.endLogo = new UnityEngine.GameObject.$ctor4("Logo", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                    this.endLogo.SetParent(this.endPanel, false);
                    var li = this.endLogo.GetComponent(UnityEngine.UI.Image);
                    li.sprite = logo;
                    li.preserveAspect = true;
                    li.raycastTarget = false;
                }
                var iconSprite = UnityEngine.Resources.Load(UnityEngine.Sprite, "Brand/Icon");
                if (iconSprite != null) {
                    // rounded app icon with a white frame
                    this.endIcon = this.Box("IconFrame", this.endPanel, new pc.Color( 1, 1, 1, 1 ));
                    var mask = this.Box("IconMask", this.endIcon, new pc.Color( 1, 1, 1, 1 ));
                    mask.anchorMin = pc.Vec2.ZERO.clone();
                    mask.anchorMax = pc.Vec2.ONE.clone();
                    mask.offsetMin = new pc.Vec2( 10, 10 );
                    mask.offsetMax = new pc.Vec2( -10, -10 );
                    mask.gameObject.AddComponent(UnityEngine.UI.Mask).showMaskGraphic = false;
                    var ii = new UnityEngine.GameObject.$ctor4("Icon", [UnityEngine.RectTransform, UnityEngine.UI.Image]).GetComponent(UnityEngine.RectTransform);
                    ii.SetParent(mask, false);
                    ii.anchorMin = pc.Vec2.ZERO.clone();
                    ii.anchorMax = pc.Vec2.ONE.clone();
                    ii.offsetMin = ($t8 = pc.Vec2.ZERO.clone(), ii.offsetMax = $t8.$clone(), $t8);
                    var im = ii.GetComponent(UnityEngine.UI.Image);
                    im.sprite = iconSprite;
                    im.raycastTarget = false;
                    var sh = this.endIcon.gameObject.AddComponent(UnityEngine.UI.Shadow);
                    sh.effectColor = new pc.Color( 0, 0, 0, 0.45 );
                    sh.effectDistance = new pc.Vec2( 0, -12 );
                }
                this.endPanel.gameObject.SetActive(false);
            },
            /*GameUI.Build end.*/

            /*GameUI.SetCaption start.*/
            SetCaption: function (s) {
if ( TRACE ) { TRACE( "GameUI#SetCaption", this ); }

                var $t;
                if (!System.String.isNullOrEmpty(s) && !Bridge.referenceEquals(s, this.lastCap)) {
                    this.capPunch = 1;
                }
                this.lastCap = ($t = s, $t != null ? $t : "");
                this.captionText.text = s;
                var target = System.String.isNullOrEmpty(s) ? 0 : 1;
                this.captionGroup.alpha = UnityEngine.Mathf.MoveTowards(this.captionGroup.alpha, target, HHGame.RealDt * 6);
            },
            /*GameUI.SetCaption end.*/

            /*GameUI.SetProgress start.*/
            SetProgress: function (pct01, show, timer) {
if ( TRACE ) { TRACE( "GameUI#SetProgress", this ); }

                this.barGroup.alpha = UnityEngine.Mathf.MoveTowards(this.barGroup.alpha, show ? 1 : 0, HHGame.RealDt * 4);
                var parent = Bridge.cast(this.barFill.parent, UnityEngine.RectTransform);
                this.barFill.sizeDelta = new pc.Vec2( UnityEngine.Mathf.Max(0, (parent.rect.width - 8) * pct01), this.barFill.sizeDelta.y );
                if (pct01 > this.lastPct + 0.0005) {
                    this.barPunch = UnityEngine.Mathf.Min(1, this.barPunch + 0.6);
                }
                this.lastPct = pct01;
                this.barText.text = System.String.format("{0}%", [Bridge.box(Math.round(pct01 * 100), System.Int32)]);
                this.timerText.transform$1.parent.gameObject.SetActive(timer >= 0);
                if (timer >= 0) {
                    this.timerText.text = Bridge.toString(timer);
                }
            },
            /*GameUI.SetProgress end.*/

            /*GameUI.SetLevel start.*/
            SetLevel: function (show, world, level) {
if ( TRACE ) { TRACE( "GameUI#SetLevel", this ); }

                var p = { v : new UnityEngine.Vector2() };
                this.lvlBox.gameObject.SetActive(show && this.ToCanvas(world, p) && GameUI.Place(this.lvlBox, p.v));
                if (level !== this.lastLvl) {
                    if (this.lastLvl > 0) {
                        this.lvlPunch = 1;
                    }
                    this.lastLvl = level;
                }
                this.lvlText.text = "LV " + level;
            },
            /*GameUI.SetLevel end.*/

            /*GameUI.SetBang start.*/
            SetBang: function (show, world) {
if ( TRACE ) { TRACE( "GameUI#SetBang", this ); }

                var p = { v : new UnityEngine.Vector2() };
                this.bang.gameObject.SetActive(show && this.ToCanvas(world, p) && GameUI.Place(this.bang, p.v.$clone().add( new pc.Vec2( Math.sin(HHGame.RealTime * 40) * 5, 0 ) )));
            },
            /*GameUI.SetBang end.*/

            /*GameUI.SetFinger start.*/
            /**
             * @instance
             * @public
             * @this GameUI
             * @memberof GameUI
             * @param   {number}                 alpha       
             * @param   {UnityEngine.Vector2}    screen01    
             * @param   {boolean}                pressed
             * @return  {void}
             */
            SetFinger: function (alpha, screen01, pressed) {
if ( TRACE ) { TRACE( "GameUI#SetFinger", this ); }

                this.finger.gameObject.SetActive(alpha > 0.01);
                if (alpha <= 0.01) {
                    return;
                }
                var s = this.Size.$clone();
                this.finger.anchoredPosition = new pc.Vec2( s.x * screen01.x, s.y * (1 - screen01.y) );
                this.finger.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (pressed ? 0.92 : 1.0) );
                this.finger.GetComponent(UnityEngine.UI.Image).color = new pc.Color( 1, 1, 1, alpha );
            },
            /*GameUI.SetFinger end.*/

            /*GameUI.Pop start.*/
            Pop: function (text, world, size) {
if ( TRACE ) { TRACE( "GameUI#Pop", this ); }

                var $t;
                var p = { v : new UnityEngine.Vector2() };
                if (!this.ToCanvas(world, p)) {
                    return;
                }
                var t = GameUI.Label(this.transform, text, size, new pc.Color( 1, 1, 1, 1 ));
                t.outlineWidth = 0.3;
                t.outlineColor = UnityEngine.Color32.op_Implicit$1(new pc.Color( 0.6, 0.05, 0.38, 1 ));
                if (size > 80) {
                    t.color = new pc.Color( 1.0, 0.9, 0.3, 1 );
                }
                var rt = t.rectTransform$1;
                rt.anchorMin = ($t = pc.Vec2.ZERO.clone(), rt.anchorMax = $t.$clone(), $t);
                rt.sizeDelta = new pc.Vec2( 400, 150 );
                rt.anchoredPosition = p.v.$clone().add( new pc.Vec2( UnityEngine.Random.Range$1(-60.0, 60.0), 40 ) );
                this.pops.add(new (System.ValueTuple$3(UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Int32)).$ctor1(rt, t, 0));
            },
            /*GameUI.Pop end.*/

            /*GameUI.Big start.*/
            /**
             * @instance
             * @public
             * @this GameUI
             * @memberof GameUI
             * @param   {string}               text    
             * @param   {UnityEngine.Color}    c
             * @return  {void}
             */
            Big: function (text, c) {
if ( TRACE ) { TRACE( "GameUI#Big", this ); }

                var $t;
                if (UnityEngine.MonoBehaviour.op_Equality(this.big, null)) {
                    this.big = GameUI.Label(this.transform, "", 120, new pc.Color( 1, 1, 1, 1 ));
                    var rt = this.big.rectTransform$1;
                    rt.anchorMin = ($t = new pc.Vec2( 0.5, 0.74 ), rt.anchorMax = $t.$clone(), $t);
                    rt.sizeDelta = new pc.Vec2( 1000, 220 );
                    this.big.outlineWidth = 0.28;
                }
                this.big.text = text;
                this.big.color = c.$clone();
                this.big.outlineColor = UnityEngine.Color32.op_Implicit$1(pc.Color.lerp( c, new pc.Color( 0, 0, 0, 1 ), 0.6 ));
                this.big.gameObject.SetActive(true);
                this.bigLife = 0;
            },
            /*GameUI.Big end.*/

            /*GameUI.ShowEnd start.*/
            /**
             * @instance
             * @public
             * @this GameUI
             * @memberof GameUI
             * @param   {string}    title     
             * @param   {string}    sub       
             * @param   {string}    button
             * @return  {void}
             */
            ShowEnd: function (title, sub, button) {
if ( TRACE ) { TRACE( "GameUI#ShowEnd", this ); }

                var $t, $t1, $t2, $t3;
                this.endLogoOnly = title == null && UnityEngine.Component.op_Inequality(this.endLogo, null);
                this.endTitle.text = ($t = title, $t != null ? $t : "HUNGRY\n<color=#ff4fb0>HOLE</color>");
                this.endSub.text = sub;
                this.endButtonText.text = button;
                this.endPanel.gameObject.SetActive(true);
                this.endT = 0;
                var hasLogo = UnityEngine.Component.op_Inequality(this.endLogo, null);
                this.endDisc.gameObject.SetActive(!hasLogo);
                this.endTitleRt.gameObject.SetActive(!this.endLogoOnly);
                if (hasLogo) {
                    if (this.endLogoOnly) {
                        GameUI.Anchor(this.endLogo, new pc.Vec2( 0.5, 0.6 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 1020, 510 ));
                    } else {
                        GameUI.Anchor(this.endLogo, new pc.Vec2( 0.5, 0.82 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 720, 360 ));
                    }
                    this.endTitleRt.anchorMin = ($t1 = new pc.Vec2( 0.5, this.endLogoOnly ? 0.62 : 0.6 ), this.endTitleRt.anchorMax = $t1.$clone(), $t1);
                    this.endSubRt.anchorMin = ($t2 = new pc.Vec2( 0.5, this.endLogoOnly ? 0.435 : 0.455 ), this.endSubRt.anchorMax = $t2.$clone(), $t2);
                }
                if (UnityEngine.Component.op_Inequality(this.endIcon, null)) {
                    this.endIcon.gameObject.SetActive(this.endLogoOnly);
                    GameUI.Anchor(this.endIcon, new pc.Vec2( 0.5, 0.83 ), pc.Vec2.ZERO.clone(), new pc.Vec2( 250, 250 ));
                }
                $t3 = Bridge.getEnumerator(System.Array.init([this.endDisc, this.endTitleRt, this.endSubRt, this.endBtn, this.endFinger, this.endLogo, this.endIcon, this.ReplayButton], UnityEngine.RectTransform));
                try {
                    while ($t3.moveNext()) {
                        var rt = $t3.Current;
                        if (UnityEngine.Component.op_Inequality(rt, null)) {
                            rt.localScale = pc.Vec3.ZERO.clone();
                        }
                    }
                } finally {
                    if (Bridge.is($t3, System.IDisposable)) {
                        $t3.System$IDisposable$Dispose();
                    }
                }
                UnityEngine.MonoBehaviour.op_Inequality(this.big, null) ? this.big.gameObject.SetActive(false) : null;
            },
            /*GameUI.ShowEnd end.*/

            /*GameUI.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "GameUI#Update", this ); }

                var dt = HHGame.RealDt;
                for (var i = (this.pops.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var rt = { };
                    var t = { };
                    var life = { };
                    Bridge.Deconstruct(this.pops.getItem(i).$clone(), rt, t, life);
                    life.v += dt;
                    rt.v.anchoredPosition = rt.v.anchoredPosition.$clone().add( new pc.Vec2( 0, 260 * dt ) );
                    var k = life.v / 0.9;
                    rt.v.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (k < 0.2 ? pc.math.lerp(0.5, 1.25, k / 0.2) : pc.math.lerp(1.25, 1.0, (k - 0.2) / 0.8)) );
                    t.v.alpha = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
                    if (life.v > 0.9) {
                        UnityEngine.MonoBehaviour.Destroy(rt.v.gameObject);
                        this.pops.removeAt(i);
                    } else {
                        this.pops.setItem(i, new (System.ValueTuple$3(UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single)).$ctor1(rt.v, t.v, life.v));
                    }
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(this.big, null) && this.big.gameObject.activeSelf) {
                    this.bigLife += dt;
                    var k1 = this.bigLife / 1.1;
                    // pop in big, settle, then float up and fade
                    var sc = k1 < 0.15 ? pc.math.lerp(0.3, 1.3, k1 / 0.15) : k1 < 0.3 ? pc.math.lerp(1.3, 1.0, (k1 - 0.15) / 0.15) : 1;
                    this.big.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( sc );
                    this.big.rectTransform$1.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(this.bigLife * 30) * 4 * UnityEngine.Mathf.Max(0, 1 - k1 * 3) );
                    this.big.rectTransform$1.anchoredPosition = new pc.Vec2( 0, k1 > 0.7 ? (k1 - 0.7) * 300 : 0 );
                    this.big.alpha = k1 < 0.7 ? 1 : 1 - (k1 - 0.7) / 0.3;
                    if (k1 >= 1) {
                        this.big.gameObject.SetActive(false);
                    }
                }
                for (var i1 = (this.exclaims.Count - 1) | 0; i1 >= 0; i1 = (i1 - 1) | 0) {
                    var target = { };
                    var rt1 = { };
                    var tx = { };
                    var life1 = { };
                    var delay = { };
                    Bridge.Deconstruct(this.exclaims.getItem(i1).$clone(), target, rt1, tx, life1, delay);
                    life1.v += dt;
                    var k2 = (life1.v - delay.v) / 0.9;
                    if (UnityEngine.Component.op_Equality(target.v, null) || k2 >= 1) {
                        UnityEngine.MonoBehaviour.Destroy(rt1.v.gameObject);
                        this.exclaims.removeAt(i1);
                        continue;
                    }
                    this.exclaims.setItem(i1, new (System.ValueTuple$5(UnityEngine.Transform,UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single,System.Single)).$ctor1(target.v, rt1.v, tx.v, life1.v, delay.v));
                    var ep = { v : new UnityEngine.Vector2() };
                    if (k2 < 0 || !this.ToCanvas(target.v.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 1.9 ) ), ep)) {
                        rt1.v.localScale = pc.Vec3.ZERO.clone();
                        continue;
                    }
                    rt1.v.anchoredPosition = ep.v.$clone().add( new pc.Vec2( 0, k2 * 30 ) );
                    rt1.v.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back(k2 / 0.25) );
                    tx.v.alpha = k2 < 0.7 ? 1 : 1 - (k2 - 0.7) / 0.3;
                }

                // bounces
                this.capPunch *= UnityEngine.Mathf.Exp(-dt * 7);
                this.barPunch *= UnityEngine.Mathf.Exp(-dt * 6);
                this.lvlPunch *= UnityEngine.Mathf.Exp(-dt * 6);
                this.captionBox.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 + this.capPunch * 0.3 * Math.cos((1 - this.capPunch) * 9)) );
                this.captionBox.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(this.capPunch * 14) * 4 * this.capPunch );
                this.barRoot.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 + this.barPunch * 0.05) );
                this.barFill.GetComponent(UnityEngine.UI.Image).color = pc.Color.lerp( GameUI.Pink, new pc.Color( 1, 1, 1, 1 ), this.barPunch * 0.45 );
                this.lvlBox.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 + this.lvlPunch * 0.6) );

                if (this.endT >= 0) {
                    this.AnimateEnd(dt);
                }
            },
            /*GameUI.Update end.*/

            /*GameUI.AnimateEnd start.*/
            AnimateEnd: function (dt) {
if ( TRACE ) { TRACE( "GameUI#AnimateEnd", this ); }

                this.endT += dt;
                var t = this.endT;
                this.endBg.color = new pc.Color( 0.05, 0.02, 0.1, pc.math.lerp(0, 0.8, Math.max(0, Math.min(1, t / 0.35))) );
                this.endDisc.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (GameUI.Back(t / 0.5) * (1 + Math.sin(t * 3) * 0.025)) );
                this.endDisc.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -t * 20 );
                if (UnityEngine.Component.op_Inequality(this.endLogo, null)) {
                    // the logo pops in, then gently breathes and sways
                    this.endLogo.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back((t - 0.1) / 0.5) ).clone().scale( (1 + Math.sin(t * 2.6) * 0.02) );
                    this.endLogo.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(t * 1.8) * 2.0 );
                }
                if (UnityEngine.Component.op_Inequality(this.endIcon, null)) {
                    this.endIcon.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back(t / 0.4) );
                    this.endIcon.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(t * 2.2 + 1) * 3.0 );
                }
                this.endTitleRt.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back((t - 0.2) / 0.45) );
                this.endTitleRt.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(t * 2.2) * 2.5 );
                this.endSubRt.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back((t - 0.45) / 0.35) );
                var press = 0;
                if (t > 1.4) {
                    var ft = (t - 1.4) % 1.1;
                    press = ft > 0.45 && ft < 0.6 ? 1 : 0;
                }
                this.endBtn.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back((t - 0.65) / 0.4) ).clone().scale( (t > 1.05 ? 1 + Math.sin((t - 1.05) * 7) * 0.05 : 1) ).clone().scale( (1 - press * 0.08) );
                this.ReplayButton.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( GameUI.Back((t - 0.9) / 0.4) );
                // finger glides in and taps the button
                var fk = Math.max(0, Math.min(1, (t - 1.05) / 0.35));
                this.endFinger.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (fk > 0 ? 1 - press * 0.1 : 0) );
                this.endFinger.anchoredPosition = new pc.Vec2().lerp( new pc.Vec2( 260, -420 ), new pc.Vec2( 150, -40 ), fk * fk * (3 - 2 * fk) ).add( new pc.Vec2( 0, -press * 14 ) );
            },
            /*GameUI.AnimateEnd end.*/

            /*GameUI.ToCanvas start.*/
            ToCanvas: function (world, p) {
if ( TRACE ) { TRACE( "GameUI#ToCanvas", this ); }

                var cam = UnityEngine.Camera.main;
                var sp = cam.WorldToScreenPoint(world);
                p.v = pc.Vec2.ZERO.clone();
                if (sp.z <= 0) {
                    return false;
                }
                p.v = new pc.Vec2( sp.x / UnityEngine.Screen.width * this.Size.x, sp.y / UnityEngine.Screen.height * this.Size.y );
                return true;
            },
            /*GameUI.ToCanvas end.*/

            /*GameUI.Box start.*/
            Box: function (name, parent, c) {
if ( TRACE ) { TRACE( "GameUI#Box", this ); }

                var go = new UnityEngine.GameObject.$ctor4(name, [UnityEngine.RectTransform, UnityEngine.UI.Image]);
                go.transform.SetParent(parent, false);
                var img = go.GetComponent(UnityEngine.UI.Image);
                img.sprite = this.round;
                img.type = UnityEngine.UI.Image.Type.Sliced;
                img.color = c.$clone();
                img.raycastTarget = Bridge.referenceEquals(name, "Button");
                return go.GetComponent(UnityEngine.RectTransform);
            },
            /*GameUI.Box end.*/


        }
    });
    /*GameUI end.*/
    /** @namespace System */

    /**
     * @memberof System
     * @callback System.Action
     * @return  {void}
     */


    /*HHGame start.*/
    /**
     * @public
     * @class HHGame
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("HHGame", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                ModeKey: null,
                /**
                 * @static
                 * @public
                 * @memberof HHGame
                 * @constant
                 * @default "HungryHole.Hook"
                 * @type string
                 */
                HookKey: null,
                /**
                 * @static
                 * @public
                 * @memberof HHGame
                 * @constant
                 * @default "HungryHole.NoUI"
                 * @type string
                 */
                NoUiKey: null,
                Route: null,
                /**
                 * @static
                 * @public
                 * @memberof HHGame
                 * @type System.Action
                 */
                AdFinished: null,
                /**
                 * @static
                 * @public
                 * @memberof HHGame
                 * @function RealDt
                 * @type number
                 */
                RealDt: 0,
                RealTime: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "HHGame#init", this ); }

                    this.ModeKey = "HungryHole.Mode";
                    this.HookKey = "HungryHole.Hook";
                    this.NoUiKey = "HungryHole.NoUI";
                    this.Route = System.Array.init([
                        new pc.Vec2( 2.9, 2.9 ), 
                        new pc.Vec2( 2.9, -2.9 ), 
                        new pc.Vec2( 2.9, -15.1 ), 
                        new pc.Vec2( 15.1, -15.1 ), 
                        new pc.Vec2( 15.1, -20.9 ), 
                        new pc.Vec2( 2.9, -20.9 ), 
                        new pc.Vec2( -2.9, -20.9 ), 
                        new pc.Vec2( -8.0, -20.6 )
                    ], UnityEngine.Vector2);
                }
            },
            methods: {
                /*HHGame.Lin:static start.*/
                Lin: function (c) {
if ( TRACE ) { TRACE( "HHGame#Lin", this ); }

                    return new pc.Color( Math.pow(c.r, 2.2), Math.pow(c.g, 2.2), Math.pow(c.b, 2.2), c.a );
                },
                /*HHGame.Lin:static end.*/

                /*HHGame.Snd:static start.*/
                Snd: function (n) {
if ( TRACE ) { TRACE( "HHGame#Snd", this ); }

                    return UnityEngine.Resources.Load(UnityEngine.AudioClip, "Audio/" + (n || ""));
                },
                /*HHGame.Snd:static end.*/


            }
        },
        fields: {
            runHook: false,
            danceHook: false,
            chaseHook: false,
            chase: 0,
            routeI: 0,
            runSpeed: 0,
            kicked: false,
            shouted: false,
            growled: false,
            kickT: 0,
            kickFrom: null,
            shout: null,
            startRadius: 0,
            growth: 0,
            edge: 0,
            playSeconds: 0,
            slowMoScale: 0,
            mode: 0,
            phase: 0,
            eaten: 0,
            total: 0,
            ended: null,
            city: null,
            hole: null,
            ui: null,
            cam: null,
            t: 0,
            pt: 0,
            slowT: 0,
            endT: 0,
            botT: 0,
            stuckT: 0,
            shake: 0,
            cap: 0,
            mv: null,
            target: null,
            camPos: null,
            camLook: null,
            introPos: null,
            introLook: null,
            fingerPos: null,
            endShown: false,
            adDone: false,
            camStarted: false,
            towerK: 0,
            dragStart: null,
            fx: null,
            combo: 0,
            level: 0,
            lastEat: 0,
            fovKick: 0,
            manStage: 0,
            voices: null,
            voice: 0,
            blip: null,
            boom: null,
            whoosh: null,
            gulp: null,
            ding: null,
            plop: null,
            yelp: null,
            scream: null,
            music: null,
            replaying: false,
            lastCta: 0,
            touched: false,
            idleT: 0
        },
        props: {
            /**
             * @instance
             * @private
             * @readonly
             * @memberof HHGame
             * @function CamRight
             * @type UnityEngine.Vector3
             */
            CamRight: {
                get: function () {
if ( TRACE ) { TRACE( "HHGame#CamRight#get", this ); }

                    var v = this.cam.transform.right.$clone();
                    v.y = 0;
                    return v.clone().normalize().$clone();
                }
            },
            CamDown: {
                get: function () {
if ( TRACE ) { TRACE( "HHGame#CamDown#get", this ); }

                    var v = this.cam.transform.forward.$clone().scale( -1 );
                    v.y = 0;
                    return v.clone().normalize().$clone();
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HHGame#init", this ); }

                this.kickFrom = new UnityEngine.Vector3();
                this.mv = new UnityEngine.Vector2();
                this.camPos = new UnityEngine.Vector3();
                this.camLook = new UnityEngine.Vector3();
                this.introPos = new UnityEngine.Vector3();
                this.introLook = new UnityEngine.Vector3();
                this.fingerPos = new UnityEngine.Vector2();
                this.runSpeed = 4.0;
                this.kickT = -1;
                this.startRadius = 0.9;
                this.growth = 0.8;
                this.edge = 0.92;
                this.playSeconds = 30;
                this.slowMoScale = 0.3;
                this.phase = HHGame.Phase.Intro;
                this.cap = Number.POSITIVE_INFINITY;
                this.fingerPos = new pc.Vec2( 0.5, 0.78 );
                this.level = 1;
                this.lastEat = -9;
                this.lastCta = -10;
            }
        },
        methods: {
            /*HHGame.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "HHGame#Start", this ); }

                this.mode = HHGame.Mode.Play; // the playable ad: always the real game
                var hook = this.mode !== HHGame.Mode.Play ? UnityEngine.PlayerPrefs.GetInt(HHGame.HookKey, 0) : 0;
                this.runHook = hook === 1;
                this.danceHook = hook === 2;
                this.chaseHook = hook === 3;
                CityBuilder.GirlHero = this.danceHook;
                CityBuilder.ThugHero = this.chaseHook;
                UnityEngine.Application.targetFrameRate = 60;
                UnityEngine.Shader.SetGlobalFloat$1("_HHLuna", 1); // web build: shaders convert colors themselves (see HHC in the shaders)

                this.cam = UnityEngine.Camera.main;
                this.cam.fieldOfView = 50;
                this.cam.nearClipPlane = 0.1;
                this.cam.farClipPlane = 400;
                this.cam.clearFlags = UnityEngine.CameraClearFlags.SolidColor;
                this.cam.backgroundColor = MeshKit.Hex("#a9dcff");
                UnityEngine.RenderSettings.fog = true;
                UnityEngine.RenderSettings.fogMode = UnityEngine.FogMode.Linear;
                UnityEngine.RenderSettings.fogColor = MeshKit.Hex("#a9dcff");
                UnityEngine.RenderSettings.fogStartDistance = 60;
                UnityEngine.RenderSettings.fogEndDistance = 150;
                UnityEngine.RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
                UnityEngine.RenderSettings.ambientSkyColor = MeshKit.Hex("#cfe6ff");
                UnityEngine.RenderSettings.ambientEquatorColor = MeshKit.Hex("#b8c6d2");
                UnityEngine.RenderSettings.ambientGroundColor = MeshKit.Hex("#7d8a68");

                this.SetupLook();
                this.city = CityBuilder.Build(this.transform);
                this.total = this.city.totalValue;
                if (this.mode === HHGame.Mode.AdFail) {
                    this.cap = this.city.tower.r / this.edge - 0.3;
                }
                this.hole = Hole.Create(this.transform);
                this.hole.R = 0.01;
                this.hole.TargetRadius = 0.01;
                this.hole.SetVisible(false);
                this.hole.Teleport(new pc.Vec3( 0, 0, 60 ));

                this.fx = Fx.Create(this.transform);
                this.ui = GameUI.Create();
                this.ui.OnEndButton = Bridge.fn.cacheBind(this, this.Cta); // the PLAY NOW button opens the store
                this.ui.OnReplay = Bridge.fn.cacheBind(this, this.Replay); // REPLAY starts the game again

                this.MakeSounds();
                this.camPos = this.cam.transform.position.$clone();
                this.camLook = this.camPos.$clone().add( this.cam.transform.forward );
            },
            /*HHGame.Start end.*/

            /*HHGame.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "HHGame#Update", this ); }

                var $t, $t1;
                if (this.city == null) {
                    return;
                } // scripts were reloaded while playing
                var rdt = UnityEngine.Mathf.Min(0.05, UnityEngine.Time.timeScale > 0 ? UnityEngine.Time.deltaTime / UnityEngine.Time.timeScale : UnityEngine.Time.unscaledDeltaTime);
                HHGame.RealDt = rdt;
                HHGame.RealTime += rdt;
                if (this.slowT > 0) {
                    this.slowT -= rdt;
                }
                UnityEngine.Time.timeScale = this.slowT > 0 ? this.slowMoScale : 1;
                var dt = rdt * UnityEngine.Time.timeScale;
                this.t += dt;

                var man = this.city.man;
                switch (this.phase) {
                    case HHGame.Phase.Intro: 
                        if (this.chaseHook) {
                            this.ChaseIntro(man, dt);
                            break;
                        }
                        if (!this.hole.isActiveAndEnabled || this.hole.TargetRadius < 0.1) {
                            // frame one: the hole is ALREADY right behind him (we see the danger before he does),
                            // creeping up and eating the cones on the way
                            this.hole.Teleport(this.danceHook ? man.transform.position.$clone().add( new pc.Vec3( 1.3, 0, -4.2 ) ) : new pc.Vec3( man.transform.position.x + 0.4, 0, man.transform.position.z - (this.runHook ? 4.4 : 4.3) ));
                            this.hole.R = this.startRadius * 0.8;
                            this.hole.TargetRadius = this.startRadius;
                            this.hole.SetVisible(true);
                            if (this.runHook) {
                                // version B: no calm walk at all, he is already running for his life
                                this.manStage = 2;
                                man.fleeDir = new pc.Vec2( 0, 1 );
                                man.moveType = Eatable.MoveType.Flee;
                                man.speed = 2.2;
                                man.panic = true;
                                this.Play(this.yelp, 0.9, 1.1);
                            }
                        } else if (man.state === Eatable.State.Idle) {
                            var d = man.XZ.$clone().sub( new pc.Vec2( this.hole.pos.x, this.hole.pos.z ) );
                            var dist = d.length();
                            if (this.danceHook) {
                                // she keeps dancing... until the very last moment: she sees it and screams into her phone
                                if (this.manStage === 0 && dist < 1.55) {
                                    this.manStage = 1;
                                    man.fleeDir = d.$clone().scale( 1.0 / ( dist ) );
                                    man.startle = 0.55;
                                    this.Play(this.yelp, 0.9, 1.5);
                                }
                            } else if (this.manStage === 0 && dist < 2.7) {
                                // he hears it, turns around (to the camera!), jumps in fright... and runs
                                this.manStage = 1;
                                man.fleeDir = d.$clone().scale( 1.0 / ( dist ) );
                                man.startle = 0.9;
                                man.moveType = Eatable.MoveType.Flee;
                                man.speed = 2.2;
                                man.panic = true;
                                this.Play(this.ding, 0.25, 0.6);
                                this.Play(this.yelp, 0.9, 1.0);
                            }
                            var hs = this.manStage === 0 ? (this.danceHook ? 1.5 : 3.0) : man.startle > 0 ? (this.danceHook ? 0.9 : 0.6) : 4.3;
                            if (dist > 0.01) {
                                var step = d.$clone().scale( 1.0 / ( dist ) ).scale( UnityEngine.Mathf.Min(dist, hs * dt) );
                                this.hole.pos = this.hole.pos.$clone().add( new pc.Vec3( step.x, 0, step.y ) );
                            }
                        }
                        if (man.state !== Eatable.State.Idle) {
                            this.phase = HHGame.Phase.Eat;
                            this.pt = 0;
                            this.Play(this.scream, 1.0, this.danceHook ? 1.5 : 1.0);
                        }
                        break;
                    case HHGame.Phase.Eat: 
                        this.pt += rdt;
                        if (this.pt > 1.4) {
                            this.phase = HHGame.Phase.Reveal;
                            this.pt = 0;
                            this.Play(this.whoosh, 0.6, 0.7);
                            this.music.Play();
                        }
                        break;
                    case HHGame.Phase.Reveal: 
                        this.pt += rdt;
                        if (this.pt > 1.9) {
                            this.phase = HHGame.Phase.Play;
                            this.pt = 0;
                        }
                        if (this.chaseHook) {
                            this.Runner(man, dt);
                            this.mv = this.ChaseBot(man, dt);
                            this.MoveHole(dt);
                        }
                        break;
                    case HHGame.Phase.Play: 
                        this.pt += dt;
                        if (this.chaseHook) {
                            this.Runner(man, dt);
                        }
                        this.mv = this.mode === HHGame.Mode.Play ? this.ReadInput() : this.chaseHook ? this.ChaseBot(man, dt) : this.Bot(dt);
                        this.MoveHole(dt);
                        if (this.mode === HHGame.Mode.Play && this.pt > this.playSeconds && this.ended == null) {
                            this.Finish("time");
                        }
                        if (this.mode === HHGame.Mode.AdFail && this.ended == null && this.city.tower.wob > 0.5) {
                            this.stuckT += dt;
                            if (this.stuckT > 3) {
                                this.Finish("fail");
                            }
                        }
                        break;
                    case HHGame.Phase.End: 
                        break;
                }

                // chase: while he can't be caught, the hole may come close but NEVER covers him
                // (it would look like he runs on top of the hole), even when it suddenly grows
                if (this.chaseHook && this.chase >= 1 && man.state === Eatable.State.Idle && this.ManSafe()) {
                    var off = new pc.Vec2( this.hole.pos.x - man.XZ.x, this.hole.pos.z - man.XZ.y );
                    var keep = UnityEngine.Mathf.Max(this.hole.R, this.hole.TargetRadius) + 0.9;
                    if (off.length() < keep) {
                        var n = off.lengthSq() > 0.0001 ? off.clone().normalize().$clone() : new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y );
                        this.hole.pos.x = man.XZ.x + n.x * keep;
                        this.hole.pos.z = man.XZ.y + n.y * keep;
                    }
                }
                this.hole.Place(); // move the hole on the same clock as the camera: smooth, no lag
                this.Traffic(dt);
                $t = Bridge.getEnumerator(this.city.all);
                try {
                    while ($t.moveNext()) {
                        var e = $t.Current;
                        if (e.state === Eatable.State.Gone) {
                            continue;
                        }
                        e.Move(dt);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.Swallow(dt);
                var i = 0;
                $t1 = Bridge.getEnumerator(this.city.all);
                try {
                    while ($t1.moveNext()) {
                        var e1 = $t1.Current;
                        if (e1.state !== Eatable.State.Gone) {
                            e1.Animate(this.t, i);
                        }
                        i = (i + 1) | 0;
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }

                this.UpdateCamera(rdt);
                this.UpdateUI(rdt);

                if (this.ended != null && !this.endShown) {
                    this.endT += rdt;
                    if (this.endT > (Bridge.referenceEquals(this.ended, "win") ? 1.8 : 1.0)) {
                        this.ShowEnd();
                    }
                } else if (this.endShown && this.mode !== HHGame.Mode.Play && !this.adDone) {
                    this.endT += rdt;
                    if (this.endT > 3.4) {
                        this.adDone = true;
                        !Bridge.staticEquals(HHGame.AdFinished, null) ? HHGame.AdFinished() : null;
                    }
                }
                // playable: once the end card is up, a tap anywhere opens the store too
                if (this.endShown && this.mode === HHGame.Mode.Play) {
                    this.endT += rdt;
                    // (we check the replay button ourselves: its uGUI click event doesn't fire in the web build)
                    if (this.endT > 0.5 && UnityEngine.Input.GetMouseButtonDown(0)) {
                        if (this.OverReplay()) {
                            this.Replay();
                        } else {
                            this.Cta();
                        }
                    }
                }
            },
            /*HHGame.Update end.*/

            /*HHGame.OverReplay start.*/
            OverReplay: function () {
if ( TRACE ) { TRACE( "HHGame#OverReplay", this ); }

                return UnityEngine.Component.op_Inequality(this.ui.ReplayButton, null) && UnityEngine.RectTransformUtility.RectangleContainsScreenPoint$1(this.ui.ReplayButton, UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition), null);
            },
            /*HHGame.OverReplay end.*/

            /*HHGame.Replay start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @return  {void}
             */
            Replay: function () {
if ( TRACE ) { TRACE( "HHGame#Replay", this ); }

                if (this.replaying) {
                    return;
                }
                this.replaying = true;
                UnityEngine.Time.timeScale = 1;
                var sc = UnityEngine.SceneManagement.SceneManager.GetActiveScene();
                UnityEngine.Debug.Log$1("HungryHole: REPLAY scene=" + (sc.name || "") + " index=" + sc.index);
                UnityEngine.SceneManagement.SceneManager.LoadScene$2(sc.name);
            },
            /*HHGame.Replay end.*/

            /*HHGame.Cta start.*/
            Cta: function () {
if ( TRACE ) { TRACE( "HHGame#Cta", this ); }

                if (HHGame.RealTime - this.lastCta < 1.0) {
                    return;
                } // the button and the full-screen tap fire on the same click
                this.lastCta = HHGame.RealTime;
                UnityEngine.Debug.Log$1("HungryHole: CTA -> InstallFullGame");
                Luna.Unity.Playable.InstallFullGame();
            },
            /*HHGame.Cta end.*/

            /*HHGame.Swallow start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {number}    dt
             * @return  {void}
             */
            Swallow: function (dt) {
if ( TRACE ) { TRACE( "HHGame#Swallow", this ); }

                var $t;
                if (this.hole.R < 0.06) {
                    return;
                }
                var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                var R = this.hole.R;
                $t = Bridge.getEnumerator(this.city.all);
                try {
                    while ($t.moveNext()) {
                        var e = $t.Current;
                        if (e.state === Eatable.State.Gone) {
                            continue;
                        }
                        var p = e.transform.position.$clone();
                        var d = hp.$clone().sub( new pc.Vec2( p.x, p.z ) ).length();
                        if (UnityEngine.MonoBehaviour.op_Equality(e, this.city.man) && e.state === Eatable.State.Idle && this.ManSafe()) {
                            continue;
                        }
                        if (e.state === Eatable.State.Idle) {
                            var edible = e.r < R * this.edge;
                            if (edible && d < R - e.r * 0.5) {
                                if (d > 0.01) {
                                    e.towardHole = (hp.$clone().sub( new pc.Vec2( p.x, p.z ) )).scale( 1.0 / ( d ) );
                                }
                                this.Capture(e);
                            } else if (!edible && d < R + e.r * 0.5) {
                                e.wob = UnityEngine.Mathf.Min(1, e.wob + dt * 4);
                                if (d > 0.01) {
                                    e.towardHole = (hp.$clone().sub( new pc.Vec2( p.x, p.z ) )).scale( 1.0 / ( d ) );
                                }
                            } else {
                                e.wob = UnityEngine.Mathf.Max(0, e.wob - dt * 3);
                            }
                            // things that fit lean in when they are on the rim: you can see they're about to go
                            var near = edible ? Math.max(0, Math.min(1, 1 - (d - (R - e.r * 0.5)) / (e.r + 0.6))) : 0;
                            if (near > 0 && d > 0.01) {
                                e.towardHole = (hp.$clone().sub( new pc.Vec2( p.x, p.z ) )).scale( 1.0 / ( d ) );
                            }
                            e.pull = UnityEngine.Mathf.MoveTowards(e.pull, near, dt * 6);
                            // people near the hole jump in fright and run away (they still get eaten, it's just funnier)
                            if (Bridge.referenceEquals(e.kind, "person") && !e.isMan && this.phase === HHGame.Phase.Play) {
                                if (!e.panic && d < R + 5.0 && d > 0.01) {
                                    this.Scare(e, hp, 0);
                                } else {
                                    if (e.panic && e.startle <= 0 && d > R + 11) {
                                        e.panic = false;
                                        e.moveType = Eatable.MoveType.None;
                                        e.walking = false;
                                    }
                                }
                            }
                            continue;
                        }
                        // falling: a tiny "grab" squash, then it tips over and tumbles faster and faster,
                        // stretching as it speeds up, drifting to the middle, and fading into the dark
                        e.fallT += dt;
                        e.fallSpeed += (15 + e.h * 1.5) * dt;
                        var axis = new pc.Vec3( e.towardHole.y, 0, -e.towardHole.x );
                        // gone only when it is fully under the ground (the tower is 30+ m tall!)
                        var bottom = e.sinking ? e.h + 0.5 : UnityEngine.Mathf.Min(e.h, 14) + 4;
                        if (!e.sinking) {
                            // the middle of the thing falls and drifts to the center; the thing tumbles around its middle
                            var c = e.fallCenter.$clone();
                            c.y -= e.fallSpeed * dt;
                            // drift to the middle; long things in a small hole go to the middle faster (so they fit)
                            var tight = Math.max(0, Math.min(1, e.h / UnityEngine.Mathf.Max(0.2, R * 2.0) - 0.5));
                            var k = UnityEngine.Mathf.Min(1, dt * (e.isMan ? 5.0 : pc.math.lerp(1.8, 6.0, tight))); // the hero drops right down the middle
                            c.x += (hp.x - c.x) * k;
                            c.z += (hp.y - c.z) * k;
                            e.fallCenter = c.$clone();
                            var maxSpin = 7.0 / (1 + e.h * 0.35); // tall things turn slower
                            e.tiltVel = UnityEngine.Mathf.Min(maxSpin, e.tiltVel + dt * 6.0 / (1 + e.r * 0.4));
                            e.tilt += e.tiltVel * dt;
                            e.heading += e.spin * dt;
                            var grab = UnityEngine.Mathf.Exp(-e.fallT * 11);
                            var stretch = Math.max(0, Math.min(e.fallSpeed * 0.02, 0.3));
                            var side = 1 + 0.22 * grab - stretch * 0.45;
                            var scale = new pc.Vec3( side, 1 - 0.32 * grab + stretch, side );
                            // keep the whole thing INSIDE the hole, so nothing pokes through the ground.
                            // The rule (user's idea): if it FITS the hole (its width is smaller), never shrink it;
                            // in a tight hole it just tips over less (a person drops in nearly upright).
                            // Only things WIDER than the hole get shrunk ("sucked in"). As the hole grows, more things fit.
                            {
                                var hh = e.h * 0.5, rr = UnityEngine.Mathf.Max(0.15, e.fallHalfW > 0 ? e.fallHalfW : e.r * 0.8);
                                var dc = new pc.Vec2( c.x, c.z ).sub( hp ).length();
                                var room = R * 0.9 - dc;
                                var fits = e.fallShrink >= 1 && rr <= UnityEngine.Mathf.Max(room, R * 0.9 - 0.05); // once shrinking, keep going (no pop)
                                if (fits) {
                                    // how far may it lean before its ends reach the hole's edge: hh*sin(t) + rr*cos(t) <= room
                                    var A = Math.sqrt(hh * hh + rr * rr), phi = Math.atan2(rr, hh);
                                    var tmax = room >= A ? UnityEngine.Mathf.PI : UnityEngine.Mathf.Max(0, Math.asin(Math.max(0, Math.min(1, room / A))) - phi);
                                    if (tmax < 1.57079637) {
                                        var baseT = Math.round(e.tilt / UnityEngine.Mathf.PI) * UnityEngine.Mathf.PI;
                                        var wantT = baseT + Math.max(-tmax, Math.min(e.tilt - baseT, tmax));
                                        e.tilt = UnityEngine.Mathf.MoveTowards(e.tilt, wantT, dt * 8);
                                    }
                                    e.fallShrink = 1;
                                } else {
                                    var sc = pc.math.lerp(1, 0.55, Math.max(0, Math.min(1, -c.y / bottom)));
                                    scale = scale.$clone().clone().scale( sc );
                                    hh *= scale.y;
                                    rr *= scale.x;
                                    var st = Math.abs(Math.sin(e.tilt)), ct = Math.abs(Math.cos(e.tilt));
                                    var reach = hh * st + rr * ct;
                                    var want = reach > 0.01 ? Math.max(0.15, Math.min(UnityEngine.Mathf.Max(0, room) / reach, 1.0)) : 1.0;
                                    // only when part of it is at/below the ground (in the air it may hang over the rim)
                                    if (c.y - (hh * ct + rr * st) > 0.1) {
                                        want = 1;
                                    }
                                    e.fallShrink = UnityEngine.Mathf.Min(e.fallShrink, pc.math.lerp(e.fallShrink, want, UnityEngine.Mathf.Min(1, dt * 25)));
                                    if (want < e.fallShrink) {
                                        e.fallShrink = UnityEngine.Mathf.Max(want, e.fallShrink - dt * 6);
                                    }
                                    scale = scale.$clone().clone().scale( e.fallShrink );
                                }
                            }
                            e.transform.localScale = scale.$clone();
                            var rot = new pc.Quat().setFromAxisAngle( axis, e.tilt * UnityEngine.Mathf.Rad2Deg ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, e.heading * UnityEngine.Mathf.Rad2Deg, 0 ) );
                            e.transform.SetPositionAndRotation(c.$clone().sub( rot.transformVector( new pc.Vec3( 0, e.h * 0.5 * scale.y, 0 ) ) ), rot);
                            if (c.y < -bottom) {
                                this.Eat(e);
                            }
                        } else {
                            // a giant sinks heavy and steady (with a speed limit), so you can watch it go all the way down
                            e.fallSpeed = UnityEngine.Mathf.Min(55, e.fallSpeed - (15 + e.h * 1.5) * dt + 38 * dt); // heavy: speeds up fast
                            p.y -= e.fallSpeed * dt;
                            var k1 = UnityEngine.Mathf.Min(1, dt * 2.5);
                            p.x += (hp.x - p.x) * k1;
                            p.z += (hp.y - p.z) * k1;
                            e.tilt = UnityEngine.Mathf.Min(0.3, e.tilt + dt * 0.4);
                            if (UnityEngine.Random.value < dt * 40) {
                                this.fx.Dust(new pc.Vec3( hp.x, 0, hp.y ), R, 2);
                            }
                            e.transform.SetPositionAndRotation(p, new pc.Quat().setFromAxisAngle( axis, e.tilt * UnityEngine.Mathf.Rad2Deg ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, e.heading * UnityEngine.Mathf.Rad2Deg, 0 ) ));
                            if (p.y < -bottom) {
                                this.Eat(e);
                            }
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*HHGame.Swallow end.*/

            /*HHGame.Capture start.*/
            Capture: function (e) {
if ( TRACE ) { TRACE( "HHGame#Capture", this ); }

                var $t, $t1;
                e.state = Eatable.State.Falling;
                e.walking = false;
                e.fallSpeed = 0;
                e.tilt = 0;
                e.fallT = 0;
                e.tiltVel = 1.2;
                e.pull = 0;
                e.startle = 0;
                e.fallShrink = 1;
                // how far it really sticks out sideways (a street lamp's arm, a bench...), measured from its middle
                {
                    var w = e.r * 0.8;
                    var mid = e.transform.position.$clone();
                    $t = Bridge.getEnumerator(e.GetComponentsInChildren(UnityEngine.Renderer));
                    try {
                        while ($t.moveNext()) {
                            var rd = $t.Current;
                            var b = rd.bounds;
                            w = UnityEngine.Mathf.Max(w, UnityEngine.Mathf.Max(Math.abs(b.min.x - mid.x), Math.abs(b.max.x - mid.x), Math.abs(b.min.z - mid.z), Math.abs(b.max.z - mid.z)));
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (Bridge.referenceEquals(e.kind, "person") || e.isMan) {
                        w = e.r * 1.2;
                    } // the body, not the swinging arms / loose rig box
                    e.fallHalfW = w;
                }
                e.fallCenter = e.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( e.h ).clone().scale( 0.5 ) );
                e.sinking = e.h > 8; // skyscrapers sink nearly straight down, shaking
                e.visual.localRotation = pc.Quat.IDENTITY.clone();
                e.visual.localPosition = pc.Vec3.ZERO.clone();
                e.spin = (UnityEngine.Random.value < 0.5 ? -1 : 1) * UnityEngine.Random.Range$1(2.0, 5.0) / (1 + e.r);

                // combo: quick bites in a row climb up a little musical ladder
                if (HHGame.RealTime - this.lastEat < 0.7) {
                    this.combo = (this.combo + 1) | 0;
                } else {
                    this.combo = 1;
                }
                this.lastEat = HHGame.RealTime;
                var ladder = 1 + UnityEngine.Mathf.Min(this.combo, 12) * 0.07;
                this.Play(this.blip, 0.35, Math.max(0.5, Math.min(1.6 - e.r * 0.35, 1.8)) * ladder);
                if (e.r > 1.2) {
                    this.Play(this.gulp, 0.7, Math.max(0.6, Math.min(1.3 - e.r * 0.12, 1.2)));
                }
                if (this.phase === HHGame.Phase.Play && this.combo >= 5 && this.combo % 5 === 0 && UnityEngine.MonoBehaviour.op_Inequality(e, this.city.tower)) {
                    this.ui.Big(System.String.format("x{0} COMBO!", [Bridge.box(this.combo, System.Int32)]), new pc.Color( 1.0, 0.85, 0.2, 1 ));
                    this.Play(this.ding, 0.45, 1 + UnityEngine.Mathf.Min(((Bridge.Int.div(this.combo, 5)) | 0), 4) * 0.12);
                }

                // feel it: the hole gulps, sparkles jump out, big things kick up dust
                this.hole.Gulp(Math.max(0.15, Math.min(e.r / UnityEngine.Mathf.Max(0.1, this.hole.R) * 1.2, 1)));
                this.fx.Sparkle(this.hole.pos.$clone(), Math.max(3, Math.min(Math.round(3 + e.r * 5), 30)), Math.max(0.6, Math.min(0.6 + e.r * 0.25, 1.8)));
                if (e.r > 1.2) {
                    this.fx.Dust(this.hole.pos, this.hole.R, Math.round(6 + e.r * 4));
                }

                // grow right away (feels snappier than waiting for it to reach the bottom)
                this.eaten += e.value;
                // ads: keep to a schedule (tower-size after ~10 s of play) so every video has the same length;
                // if the bot falls behind, bites count a bit more
                var g = this.growth;
                if (this.phase === HHGame.Phase.Play) {
                    var need = this.city.tower.r / this.edge + 0.15;
                    var plan = pc.math.lerp(this.startRadius, need, Math.max(0, Math.min(1, this.pt / (this.mode === HHGame.Mode.Play ? 20.0 : 10.0))));
                    g *= Math.max(1.0, Math.min(plan / UnityEngine.Mathf.Max(0.1, this.hole.TargetRadius), this.chaseHook ? 4.5 : 3.0));
                }
                this.hole.TargetRadius = UnityEngine.Mathf.Min(this.cap, Math.sqrt(this.hole.TargetRadius * this.hole.TargetRadius + g * e.r * e.r));
                if (this.phase === HHGame.Phase.Play) {
                    this.ui.Pop("+" + e.value, this.hole.pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.5 ) ), UnityEngine.Mathf.Min(110, ((52 + Bridge.Int.mul(e.value, 3)) | 0)));
                }

                var lv = (Math.floor((this.hole.TargetRadius - this.startRadius) * 1.6) + 1) | 0;
                if (lv > this.level) {
                    this.level = lv;
                    if (this.phase === HHGame.Phase.Play && UnityEngine.MonoBehaviour.op_Inequality(e, this.city.tower)) {
                        this.ui.Big("LEVEL UP!", GameUI.Pink);
                        this.hole.Shockwave();
                        this.fx.SparkRing(this.hole.pos, this.hole.TargetRadius, 28);
                        this.Play(this.ding, 0.6, 1);
                        this.fovKick = 7;
                    }
                }
                if (e.r > 2) {
                    this.shake = UnityEngine.Mathf.Max(this.shake, e.r * 0.12);
                }
                if (UnityEngine.MonoBehaviour.op_Equality(e, this.city.man)) {
                    this.slowT = 1.1;
                    if (this.chaseHook && this.phase === HHGame.Phase.Play) {
                        this.ui.Big("GOTCHA!", GameUI.Pink);
                        this.Play(this.scream, 1.0, 0.85);
                    }
                    // everyone around saw that: they jump and run!
                    var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                    $t1 = Bridge.getEnumerator(this.city.all);
                    try {
                        while ($t1.moveNext()) {
                            var o = $t1.Current;
                            if (Bridge.referenceEquals(o.kind, "person") && !o.isMan && o.state === Eatable.State.Idle && o.XZ.$clone().sub( hp ).length() < 16) {
                                this.Scare(o, hp, UnityEngine.Random.Range$1(0.0, 0.35));
                            }
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                }
                if (UnityEngine.MonoBehaviour.op_Equality(e, this.city.tower)) {
                    this.slowT = 0.7;
                    this.shake = 1.2;
                    this.Play(this.boom, 0.9, 1);
                    this.fx.Dust(this.hole.pos, this.hole.R, 60);
                    this.fx.Sparkle(this.hole.pos.$clone(), 60, 2.2);
                    this.fovKick = 10;
                }
            },
            /*HHGame.Capture end.*/

            /*HHGame.Scare start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {Eatable}                e        
             * @param   {UnityEngine.Vector2}    from     
             * @param   {number}                 delay
             * @return  {void}
             */
            Scare: function (e, from, delay) {
if ( TRACE ) { TRACE( "HHGame#Scare", this ); }

                var d = e.XZ.$clone().sub( from );
                var ang = UnityEngine.Random.Range$1(-25.0, 25.0) * UnityEngine.Mathf.Deg2Rad, ca = Math.cos(ang), sa = Math.sin(ang);
                var dir = d.lengthSq() > 0.0001 ? d.clone().normalize().$clone() : UnityEngine.Random.insideUnitCircle.clone().normalize().$clone();
                e.fleeDir = new pc.Vec2( dir.x * ca - dir.y * sa, dir.x * sa + dir.y * ca );
                e.panic = true;
                e.startle = 0.4 + delay;
                e.moveType = Eatable.MoveType.Flee;
                e.speed = UnityEngine.Random.Range$1(3.0, 3.8);
                this.ui.Exclaim(e.transform, delay);
            },
            /*HHGame.Scare end.*/

            /*HHGame.Traffic start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {number}    dt
             * @return  {void}
             */
            Traffic: function (dt) {
if ( TRACE ) { TRACE( "HHGame#Traffic", this ); }

                var $t, $t1, $t2;
                var cars = new (System.Collections.Generic.List$1(Eatable)).ctor();
                $t = Bridge.getEnumerator(this.city.all);
                try {
                    while ($t.moveNext()) {
                        var e = $t.Current;
                        if (e.state === Eatable.State.Idle && e.moveType === Eatable.MoveType.Lane) {
                            cars.add(e);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                $t1 = Bridge.getEnumerator(cars);
                try {
                    while ($t1.moveNext()) {
                        var a = $t1.Current;
                        var pa = a.XZ.$clone();
                        var fa = a.laneAlongZ ? new pc.Vec2( 0, a.dir ) : new pc.Vec2( a.dir, 0 );
                        var block = false;
                        $t2 = Bridge.getEnumerator(cars);
                        try {
                            while ($t2.moveNext()) {
                                var b = $t2.Current;
                                if (UnityEngine.MonoBehaviour.op_Equality(b, a)) {
                                    continue;
                                }
                                var pb = b.XZ.$clone();
                                if (b.laneAlongZ === a.laneAlongZ) {
                                    if (b.dir !== a.dir) {
                                        continue;
                                    }
                                    var dd = pb.$clone().sub( pa );
                                    var ahead = dd.dot( fa ), lat = Math.abs(dd.dot( new pc.Vec2( fa.y, -fa.x ) ));
                                    if (lat < 1.0 && ahead > 0 && ahead < a.halfLen + b.halfLen + 1.8) {
                                        block = true;
                                        break;
                                    }
                                } else {
                                    var P = a.laneAlongZ ? new pc.Vec2( pa.x, pb.y ) : new pc.Vec2( pb.x, pa.y );
                                    var fb = b.laneAlongZ ? new pc.Vec2( 0, b.dir ) : new pc.Vec2( b.dir, 0 );
                                    var da = P.$clone().sub( pa ).dot( fa ), db = P.$clone().sub( pb ).dot( fb );
                                    var ca = a.halfLen + 1.3, cb = b.halfLen + 1.3;
                                    if (da < -ca || da > ca + 4.0 || db < -cb || db > cb + 4.0) {
                                        continue;
                                    }
                                    var aIn = Math.abs(da) < ca, bIn = Math.abs(db) < cb;
                                    if (aIn && !bIn) {
                                        continue;
                                    }
                                    if (bIn && !aIn) {
                                        block = true;
                                        break;
                                    }
                                    if (da > db + 0.01 || (Math.abs(da - db) <= 0.01 && !a.laneAlongZ)) {
                                        block = true;
                                        break;
                                    }
                                }
                            }
                        } finally {
                            if (Bridge.is($t2, System.IDisposable)) {
                                $t2.System$IDisposable$Dispose();
                            }
                        }
                        a.speed = UnityEngine.Mathf.MoveTowards(a.speed, block ? 0 : a.cruise, dt * (block ? 16 : 5));
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
            },
            /*HHGame.Traffic end.*/

            /*HHGame.Eat start.*/
            Eat: function (e) {
if ( TRACE ) { TRACE( "HHGame#Eat", this ); }

                e.state = Eatable.State.Gone;
                this.Play(this.plop, 0.22, Math.max(0.6, Math.min(1.5 - e.r * 0.3, 1.6)));
                UnityEngine.MonoBehaviour.Destroy(e.gameObject);
                if (UnityEngine.MonoBehaviour.op_Equality(e, this.city.tower)) {
                    this.Finish("win");
                }
            },
            /*HHGame.Eat end.*/

            /*HHGame.Finish start.*/
            Finish: function (how) {
if ( TRACE ) { TRACE( "HHGame#Finish", this ); }

                if (this.ended != null) {
                    return;
                }
                this.ended = how;
                this.endT = 0;
                if (Bridge.referenceEquals(how, "fail")) {
                    this.Play(this.boom, 0.5, 0.6);
                }
            },
            /*HHGame.Finish end.*/

            /*HHGame.ShowEnd start.*/
            ShowEnd: function () {
if ( TRACE ) { TRACE( "HHGame#ShowEnd", this ); }

                this.endShown = true;
                this.endT = 0;
                this.phase = HHGame.Phase.End;
                var pct = Math.round(this.eaten / this.total * 100);
                if (this.mode === HHGame.Mode.Play) {
                    if (Bridge.referenceEquals(this.ended, "win")) {
                        this.ui.ShowEnd(null, "Eat the whole city!", "PLAY NOW");
                    } else {
                        this.ui.ShowEnd("TIME'S\n<color=#ff4fb0>UP!</color>", System.String.format("You ate {0}% of the city.\nCan you eat the TOWER?", [Bridge.box(pct, System.Int32)]), "PLAY NOW");
                    }
                    Luna.Unity.LifeCycle.GameEnded();
                } else if (this.chaseHook && !Bridge.referenceEquals(this.ended, "win")) {
                    this.ui.ShowEnd("HE GOT\n<color=#ff4fb0>AWAY!</color>", "So close...\nCan YOU catch him?", "PLAY NOW");
                } else {
                    if (Bridge.referenceEquals(this.ended, "win")) {
                        this.ui.ShowEnd(null, "Eat the whole city!", "PLAY NOW");
                    } else {
                        this.ui.ShowEnd("SO\n<color=#ff4fb0>CLOSE!</color>", "Just a tiny bit too small...\nCan YOU eat the tower?", "PLAY NOW");
                    }
                }
            },
            /*HHGame.ShowEnd end.*/

            /*HHGame.ChaseIntro start.*/
            ChaseIntro: function (man, dt) {
if ( TRACE ) { TRACE( "HHGame#ChaseIntro", this ); }

                if (!this.hole.isActiveAndEnabled || this.hole.TargetRadius < 0.1) {
                    this.kickFrom = man.transform.position.$clone();
                    this.hole.Teleport(man.transform.position.$clone().add( new pc.Vec3( 1.85, 0, -0.3 ) ));
                    this.hole.R = this.startRadius * 0.85;
                    this.hole.TargetRadius = this.startRadius;
                    this.hole.SetVisible(true);
                    man.heading = 1.57079637; // facing the hole (inside the block, away from the road)
                    man.walking = false;
                    man.panic = false;
                }
                var cone = this.city.kickCone;
                // the kick lands (his foot hits the cone at about 0.55 s)
                if (!this.kicked && this.t > 0.55 && UnityEngine.MonoBehaviour.op_Inequality(cone, null) && cone.state === Eatable.State.Idle) {
                    this.kicked = true;
                    this.kickT = 0;
                    cone.loose = true;
                    this.kickFrom = man.transform.position.$clone();
                    this.fx.Dust(cone.transform.position, 0.4, 6);
                    this.Play(this.blip, 0.5, 0.7);
                }
                if (this.kickT >= 0 && UnityEngine.MonoBehaviour.op_Inequality(cone, null) && cone.state === Eatable.State.Idle) {
                    // the cone flies in an arc, spinning, right into the hole
                    this.kickT += dt;
                    var k = Math.max(0, Math.min(1, this.kickT / 0.5));
                    var a = new pc.Vec3( this.kickFrom.x + 0.75, 0, this.kickFrom.z - 0.1 );
                    var b = this.hole.pos.$clone();
                    var p = new pc.Vec3().lerp( a, b, k ).add( pc.Vec3.UP.clone().clone().scale( Math.sin(k * UnityEngine.Mathf.PI) ).clone().scale( 1.6 ) );
                    cone.transform.SetPositionAndRotation(p, new pc.Quat().setFromEulerAngles_Unity( k * 720, 0, k * 300 ));
                    if (k >= 1) {
                        cone.towardHole = pc.Vec2.RIGHT.clone();
                        this.Capture(cone);
                    }
                }
                // ...then he shouts at it
                if (!this.shouted && this.t > 1.45) {
                    this.shouted = true;
                    man.clipIdle = "Shouting_Angrily";
                    man.idleClipStart = 0.4;
                    this.Play(this.shout, 0.9, 1.0);
                }
                if (this.shouted && !this.growled && this.t > 1.95 && this.t < 2.0 + dt) {
                    this.Play(this.shout, 0.8, 0.92);
                }
                // ...the hole is NOT happy: it growls and lunges
                if (!this.growled && this.t > 2.7) {
                    this.growled = true;
                    this.hole.Gulp(1);
                    this.hole.Shockwave();
                    this.shake = 0.35;
                    this.fovKick = 6;
                    this.Play(this.boom, 0.8, 0.55);
                    this.Play(this.gulp, 0.8, 0.6);
                    this.fx.Dust(this.hole.pos, this.hole.R, 14);
                    this.hole.TargetRadius = this.startRadius * 1.2;
                    man.startle = 0.45;
                    this.Play(this.yelp, 0.9, 0.85);
                }
                if (this.growled) {
                    var to = man.transform.position.$clone().sub( this.hole.pos );
                    to.y = 0;
                    this.hole.pos = this.hole.pos.$clone().add( to.clone().normalize().$clone().clone().scale( UnityEngine.Mathf.Min(0.9 * dt, UnityEngine.Mathf.Max(0, to.length() - 1.4)) ) );
                }
                // ...RUN!
                if (this.growled && this.t > 3.15) {
                    this.chase = 1;
                    this.routeI = 0;
                    man.panic = true;
                    man.walking = true;
                    man.idleClipStart = -1;
                    this.phase = HHGame.Phase.Reveal;
                    this.pt = 0;
                    this.Play(this.whoosh, 0.6, 0.7);
                    this.music.Play();
                }
            },
            /*HHGame.ChaseIntro end.*/

            /*HHGame.Runner start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {Eatable}    man    
             * @param   {number}     dt
             * @return  {void}
             */
            Runner: function (man, dt) {
if ( TRACE ) { TRACE( "HHGame#Runner", this ); }

                if (man.state !== Eatable.State.Idle || man.startle > 0) {
                    return;
                }
                var p = man.transform.position.$clone();
                var gap = man.XZ.$clone().sub( new pc.Vec2( this.hole.pos.x, this.hole.pos.z ) ).length() - this.hole.R;
                if (this.chase === 1) {
                    var wp = HHGame.Route[this.routeI].$clone();
                    var d = wp.$clone().sub( man.XZ );
                    var m = d.length();
                    var want = gap < 1.3 ? 6.8 : gap > 4.5 ? 2.0 : 4.3;
                    this.runSpeed = UnityEngine.Mathf.MoveTowards(this.runSpeed, want, dt * 10);
                    if (m < 0.15) {
                        this.routeI = (this.routeI + 1) | 0;
                        if (this.routeI >= HHGame.Route.length) {
                            // made it to the tower: he turns around and shouts at us
                            this.chase = 2;
                            man.panic = false;
                            man.walking = false;
                            man.clipIdle = "Shouting_Angrily";
                            man.idleClipStart = 0;
                            this.Play(this.shout, 0.9, 1.0);
                            return;
                        }
                        return;
                    }
                    var step = d.$clone().scale( 1.0 / ( m ) ).scale( UnityEngine.Mathf.Min(m, this.runSpeed * dt) );
                    p.x += step.x;
                    p.z += step.y;
                    man.heading = UnityEngine.Mathf.LerpAngle(man.heading * UnityEngine.Mathf.Rad2Deg, Math.atan2(d.x, d.y) * UnityEngine.Mathf.Rad2Deg, UnityEngine.Mathf.Min(1, dt * 14)) * UnityEngine.Mathf.Deg2Rad;
                    man.transform.position = p.$clone();
                    if (UnityEngine.Component.op_Inequality(man.anim, null)) {
                        man.anim.getItem("Running").speed = Math.max(0.7, Math.min(this.runSpeed / 4.3, 1.5));
                    }
                } else if (this.chase === 2) {
                    var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                    var spot = HHGame.Route[((HHGame.Route.length - 1) | 0)].$clone();
                    // while he can't be caught, he jumps out of the way when the hole comes at him
                    if (this.ManSafe()) {
                        var away = spot.$clone().sub( hp );
                        if (away.length() < this.hole.R + 1.3) {
                            spot = hp.$clone().add( (away.lengthSq() > 0.01 ? away.clone().normalize().$clone() : pc.Vec2.UP.clone()).scale( (this.hole.R + 1.6) ) );
                        }
                    }
                    var d1 = spot.$clone().sub( man.XZ );
                    var m1 = d1.length();
                    var moving = m1 > 0.3;
                    if (moving) {
                        var step1 = d1.$clone().scale( 1.0 / ( m1 ) ).scale( UnityEngine.Mathf.Min(m1, 7.0 * dt) );
                        p.x += step1.x;
                        p.z += step1.y;
                        man.transform.position = p.$clone();
                    }
                    man.walking = moving;
                    man.panic = moving;
                    var face = moving ? d1.$clone() : hp.$clone().sub( man.XZ );
                    man.heading = UnityEngine.Mathf.LerpAngle(man.heading * UnityEngine.Mathf.Rad2Deg, Math.atan2(face.x, face.y) * UnityEngine.Mathf.Rad2Deg, UnityEngine.Mathf.Min(1, dt * 10)) * UnityEngine.Mathf.Deg2Rad;
                }
            },
            /*HHGame.Runner end.*/

            /*HHGame.ManSafe start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @return  {boolean}
             */
            ManSafe: function () {
if ( TRACE ) { TRACE( "HHGame#ManSafe", this ); }

                if (!this.chaseHook) {
                    return false;
                }
                if (this.chase < 2 || this.mode !== HHGame.Mode.AdWin) {
                    return true;
                }
                return this.city.tower.r >= this.hole.R * this.edge;
            },
            /*HHGame.ManSafe end.*/

            /*HHGame.ChaseBot start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {Eatable}                man    
             * @param   {number}                 dt
             * @return  {UnityEngine.Vector2}
             */
            ChaseBot: function (man, dt) {
if ( TRACE ) { TRACE( "HHGame#ChaseBot", this ); }

                var $t, $t1;
                var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                if (this.chase === 2) {
                    if (this.mode === HHGame.Mode.AdWin && man.state === Eatable.State.Idle && !this.ManSafe()) {
                        return this.Steer(man.XZ, dt);
                    }
                    if (man.state !== Eatable.State.Idle || (this.mode === HHGame.Mode.AdFail && this.hole.TargetRadius >= this.cap - 0.05)) {
                        return this.Bot(dt);
                    }
                    // not big enough yet: eat everything around the tower block (but don't sit on top of him)
                    this.botT -= dt;
                    if (this.botT <= 0 || UnityEngine.MonoBehaviour.op_Equality(this.target, null) || this.target.state !== Eatable.State.Idle) {
                        this.botT = 0.25;
                        this.target = null;
                        var bs = 0;
                        $t = Bridge.getEnumerator(this.city.all);
                        try {
                            while ($t.moveNext()) {
                                var o = $t.Current;
                                if (o.state !== Eatable.State.Idle || UnityEngine.MonoBehaviour.op_Equality(o, man) || UnityEngine.MonoBehaviour.op_Equality(o, this.city.tower) || o.r >= this.hole.R * this.edge) {
                                    continue;
                                }
                                if (o.XZ.$clone().sub( this.city.tower.XZ ).length() > 16 || o.XZ.y < this.city.tower.XZ.y || o.XZ.$clone().sub( man.XZ ).length() < this.hole.R + 1) {
                                    continue;
                                }
                                var sc = o.r * o.r / (o.XZ.$clone().sub( hp ).length() + 3);
                                if (sc > bs) {
                                    bs = sc;
                                    this.target = o;
                                }
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                    }
                    if (UnityEngine.MonoBehaviour.op_Inequality(this.target, null)) {
                        return this.Steer(this.target.XZ, dt);
                    }
                    var off = hp.$clone().sub( man.XZ );
                    if (off.lengthSq() < 0.01) {
                        off = new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y );
                    }
                    return this.Steer(man.XZ.$clone().add( off.clone().normalize().$clone().scale( (this.hole.R + 1.5) ) ), dt);
                }
                var dirRun = new pc.Vec2( Math.sin(man.heading), Math.cos(man.heading) );
                var goal = man.XZ.$clone().sub( dirRun.$clone().scale( (this.hole.R + 1.5) ) );
                var gap = man.XZ.$clone().sub( hp ).length() - this.hole.R;
                this.botT -= dt;
                if (this.botT <= 0 || UnityEngine.MonoBehaviour.op_Equality(this.target, null) || this.target.state !== Eatable.State.Idle) {
                    this.botT = 0.25;
                    this.target = null;
                    var bs1 = 0;
                    // only quick grabs that are on the way (between the hole and him), so the chase stays tight
                    if (gap < 4.0) {
                        $t1 = Bridge.getEnumerator(this.city.all);
                        try {
                            while ($t1.moveNext()) {
                                var o1 = $t1.Current;
                                if (o1.state !== Eatable.State.Idle || UnityEngine.MonoBehaviour.op_Equality(o1, man) || UnityEngine.MonoBehaviour.op_Equality(o1, this.city.tower) || o1.r >= this.hole.R * this.edge) {
                                    continue;
                                }
                                var d = o1.XZ.$clone().sub( hp ).length();
                                if (d > this.hole.R + 3.0 || o1.XZ.$clone().sub( man.XZ ).length() > hp.$clone().sub( man.XZ ).length() + 1) {
                                    continue;
                                }
                                var sc1 = o1.r * o1.r / (d + 1);
                                if (sc1 > bs1) {
                                    bs1 = sc1;
                                    this.target = o1;
                                }
                            }
                        } finally {
                            if (Bridge.is($t1, System.IDisposable)) {
                                $t1.System$IDisposable$Dispose();
                            }
                        }
                    }
                }
                return this.Steer(UnityEngine.MonoBehaviour.op_Inequality(this.target, null) ? this.target.XZ.$clone() : goal.$clone(), dt);
            },
            /*HHGame.ChaseBot end.*/

            /*HHGame.Steer start.*/
            Steer: function (to, dt) {
if ( TRACE ) { TRACE( "HHGame#Steer", this ); }

                var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                var d = to.$clone().sub( hp );
                var m = d.length();
                var want = pc.Vec2.ZERO.clone();
                if (m > 0.05) {
                    var dir = new pc.Vec3( d.x, 0, d.y ).scale( 1.0 / ( m ) );
                    want = new pc.Vec2( dir.dot( this.CamRight ), dir.dot( this.CamDown ) ).scale( UnityEngine.Mathf.Min(1, m / 0.8) );
                }
                return this.mv.$clone().add( (want.$clone().sub( this.mv )).scale( UnityEngine.Mathf.Min(1, dt * 7) ) );
            },
            /*HHGame.Steer end.*/

            /*HHGame.MoveHole start.*/
            MoveHole: function (dt) {
if ( TRACE ) { TRACE( "HHGame#MoveHole", this ); }

                var sp = 6 + this.hole.R * 1.3;
                var w = this.CamRight.$clone().clone().scale( this.mv.x ).add( this.CamDown.$clone().clone().scale( this.mv.y ) );
                // the whole city is open: the hole may go right up to the edge of the map (its rim stays on the ground)
                var lim = UnityEngine.Mathf.Max(20, 70.8 - this.hole.R);
                this.hole.pos.x = Math.max(-lim, Math.min(this.hole.pos.x + w.x * sp * dt, lim));
                this.hole.pos.z = Math.max(-lim, Math.min(this.hole.pos.z + w.z * sp * dt, lim));
            },
            /*HHGame.MoveHole end.*/

            /*HHGame.ReadInput start.*/
            ReadInput: function () {
if ( TRACE ) { TRACE( "HHGame#ReadInput", this ); }

                if (UnityEngine.Input.GetMouseButton(0)) {
                    var p = UnityEngine.Vector2.FromVector3(UnityEngine.Input.mousePosition.$clone());
                    if (pc.Vec2.equals( this.dragStart, null )) {
                        this.dragStart = p.$clone();
                    }
                    var d = (p.$clone().sub( System.Nullable.getValue(this.dragStart) )).scale( 1.0 / ( (UnityEngine.Screen.width * 0.12) ) );
                    d.y = -d.y; // screen y goes up, we want "down" to be +y like the finger
                    this.touched = true;
                    this.idleT = 0;
                    return pc.Vec2.lengthClamp( d, 1 );
                }
                this.dragStart = null;
                return pc.Vec2.ZERO.clone();
            },
            /*HHGame.ReadInput end.*/

            /*HHGame.Bot start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {number}                 dt
             * @return  {UnityEngine.Vector2}
             */
            Bot: function (dt) {
if ( TRACE ) { TRACE( "HHGame#Bot", this ); }

                var $t;
                var hp = new pc.Vec2( this.hole.pos.x, this.hole.pos.z );
                this.botT -= dt;
                if (this.botT <= 0 || UnityEngine.MonoBehaviour.op_Equality(this.target, null) || this.target.state !== Eatable.State.Idle) {
                    this.botT = 0.3;
                    var best = null;
                    var bs = -1;
                    var towerEdible = this.city.tower.r < this.hole.R * this.edge;
                    if (towerEdible || (this.mode === HHGame.Mode.AdFail && this.hole.TargetRadius >= this.cap - 0.05)) {
                        best = this.city.tower;
                    } else {
                        $t = Bridge.getEnumerator(this.city.all);
                        try {
                            while ($t.moveNext()) {
                                var o = $t.Current;
                                if (o.state !== Eatable.State.Idle || UnityEngine.MonoBehaviour.op_Equality(o, this.city.tower) || o.r >= this.hole.R * this.edge) {
                                    continue;
                                }
                                var d = o.XZ.$clone().sub( hp ).length(), sc = o.r * o.r / (d + 3);
                                if (sc > bs) {
                                    bs = sc;
                                    best = o;
                                }
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                    }
                    this.target = best;
                }
                var want = pc.Vec2.ZERO.clone();
                if (UnityEngine.MonoBehaviour.op_Inequality(this.target, null)) {
                    var d1 = this.target.XZ.$clone().sub( hp );
                    var m = d1.length();
                    if (m > 0.05) {
                        var dir = new pc.Vec3( d1.x, 0, d1.y ).scale( 1.0 / ( m ) );
                        want = new pc.Vec2( dir.dot( this.CamRight ), dir.dot( this.CamDown ) ).scale( UnityEngine.Mathf.Min(1, m / 0.8) );
                    }
                }
                var k = UnityEngine.Mathf.Min(1, dt * 7);
                return this.mv.$clone().add( (want.$clone().sub( this.mv )).scale( k ) );
            },
            /*HHGame.Bot end.*/

            /*HHGame.UpdateCamera start.*/
            UpdateCamera: function (rdt) {
if ( TRACE ) { TRACE( "HHGame#UpdateCamera", this ); }

                var GameCam = null;
                var man = this.city.man;
                var tgt = { v : new UnityEngine.Vector3() }, look = { v : new UnityEngine.Vector3() };

                GameCam = Bridge.fn.bind(this, function (p, l) {
                    var ht = 8 + this.hole.R * 3.4;
                    var f = this.hole.pos.$clone();
                    // chase: look between the hole and him, so you always see who we're after
                    if (this.chaseHook && this.chase >= 1 && this.city.man.state === Eatable.State.Idle && this.city.tower.state === Eatable.State.Idle) {
                        ht += 2;
                        f = new pc.Vec3().lerp( this.hole.pos, this.city.man.transform.position, 0.4 );
                        f.y = 0;
                    }

                    p.v = new pc.Vec3( f.x, ht, f.z + ht * 0.62 );
                    l.v = new pc.Vec3( f.x, 0, f.z - 1 );
                });
                switch (this.phase) {
                    case HHGame.Phase.Intro: 
                        {
                            var m = man.transform.position.$clone();
                            if (this.chaseHook) {
                                // street level, from the side: him, the cone, and the hole all in one shot
                                tgt.v = new pc.Vec3( m.x + 0.75, 1.75, m.z + 6.6 );
                                look.v = new pc.Vec3( m.x + 0.75, 0.8, m.z - 0.3 );
                                m = new pc.Vec3( this.kickFrom.x, 0, this.kickFrom.z ); // (don't follow his kick jump)
                            } else if (this.danceHook) {
                                // we ARE her phone: propped up in front of her at chest height
                                tgt.v = new pc.Vec3( m.x, 1.2, m.z + 3.2 );
                                look.v = new pc.Vec3( m.x, 0.75, m.z - 1.0 );
                            } else {
                                tgt.v = new pc.Vec3( m.x + 1.5, 1.8, m.z + 5.0 );
                                look.v = new pc.Vec3( m.x - 0.1, 0.9, m.z - 2.5 );
                            }
                            if (!this.camStarted) {
                                this.camPos = tgt.v.$clone();
                                this.camLook = look.v.$clone();
                                this.camStarted = true;
                            } else {
                                this.camPos = new pc.Vec3().lerp( this.camPos, tgt.v, 0.2 );
                                this.camLook = new pc.Vec3().lerp( this.camLook, look.v, 0.2 );
                            }
                            this.introPos = this.camPos.$clone();
                            this.introLook = this.camLook.$clone();
                            break;
                        }
                    case HHGame.Phase.Eat: 
                        this.camPos = this.introPos.$clone();
                        this.camLook = new pc.Vec3().lerp( this.camLook, this.hole.pos, 0.04 );
                        this.introLook = this.camLook.$clone();
                        break;
                    case HHGame.Phase.Reveal: 
                        {
                            GameCam(tgt, look);
                            var k = Math.max(0, Math.min(1, this.pt / 1.9));
                            k = k * k * (3 - 2 * k);
                            this.camPos = new pc.Vec3().lerp( this.introPos, tgt.v, k ).add( pc.Vec3.UP.clone().clone().scale( Math.sin(k * UnityEngine.Mathf.PI) ).clone().scale( 6 ) );
                            this.camLook = new pc.Vec3().lerp( this.introLook, look.v, k );
                            break;
                        }
                    default: 
                        {
                            GameCam(tgt, look);
                            // Tower shot: when the hole reaches the tower, pull back and look from lower,
                            // so you see the whole tower sink (WIN) or lean, stuck on the rim (FAIL).
                            var tw = this.city.tower;
                            var focus = this.phase === HHGame.Phase.End ? this.towerK > 0 : UnityEngine.MonoBehaviour.op_Inequality(tw, null) && (tw.state === Eatable.State.Falling || (UnityEngine.MonoBehaviour.op_Equality(this.target, tw) && tw.XZ.$clone().sub( new pc.Vec2( this.hole.pos.x, this.hole.pos.z ) ).length() < this.hole.R + 9));
                            this.towerK = UnityEngine.Mathf.MoveTowards(this.towerK, focus ? 1 : 0, rdt * 0.9);
                            if (this.towerK > 0) {
                                var k1 = this.towerK * this.towerK * (3 - 2 * this.towerK);
                                var tp = new pc.Vec3( this.hole.pos.x - 32, 22, this.hole.pos.z + 9 ); // from the park side: only trees in front
                                var tl = new pc.Vec3( this.hole.pos.x, 7, this.hole.pos.z );
                                tgt.v = new pc.Vec3().lerp( tgt.v, tp, k1 );
                                look.v = new pc.Vec3().lerp( look.v, tl, k1 );
                            }
                            this.camPos = new pc.Vec3().lerp( this.camPos, tgt.v, UnityEngine.Mathf.Min(1, rdt * 4) );
                            this.camLook = new pc.Vec3().lerp( this.camLook, look.v, UnityEngine.Mathf.Min(1, rdt * 6) );
                            break;
                        }
                }
                var camP = this.camPos.$clone();
                if (this.shake > 0.01) {
                    camP = camP.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-0.5, 0.5), UnityEngine.Random.Range$1(-0.5, 0.5), 0 ).clone().scale( this.shake ) );
                    this.shake *= Math.pow(0.05, rdt);
                }
                this.cam.transform.position = camP.$clone();
                this.cam.transform.LookAt$2(this.camLook);
                this.fovKick *= UnityEngine.Mathf.Exp(-rdt * 4);
                this.cam.fieldOfView = 50 + this.fovKick;
                this.UpdateFocus(rdt);
            },
            /*HHGame.UpdateCamera end.*/

            /*HHGame.SetSsao start.*/
            SetSsao: function (on) {
if ( TRACE ) { TRACE( "HHGame#SetSsao", this ); }
 },
            /*HHGame.SetSsao end.*/

            /*HHGame.SetupLook start.*/
            SetupLook: function () {
if ( TRACE ) { TRACE( "HHGame#SetupLook", this ); }

                var $t;
                // warm low sun, soft shadows
                var sun = UnityEngine.Object.FindObjectOfType(UnityEngine.Light);
                if (UnityEngine.Component.op_Inequality(sun, null)) {
                    sun.color = new pc.Color( 1.0, 0.9, 0.76, 1 );
                    sun.intensity = 1.6;
                    sun.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 46, -38, 0 );
                    sun.shadowStrength = 0.9;
                    sun.color = HHGame.Lin(sun.color.$clone()); // web build: Luna uses light colors as-is, Unity converts them first
                }
                // the video sky after its film look; fog fades into the same color (converted for the shaders light math)
                if (UnityEngine.Component.op_Inequality(this.cam, null)) {
                    this.cam.backgroundColor = MeshKit.Hex("#a3c3db");
                }
                UnityEngine.RenderSettings.fogColor = HHGame.Lin(MeshKit.Hex("#a3c3db"));
                // blue sky light from above, warm bounce from the ground
                UnityEngine.RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
                UnityEngine.RenderSettings.ambientSkyColor = ($t = MeshKit.Hex("#b9dcff"), new pc.Color( $t.r * 1.05, $t.g * 1.05, $t.b * 1.05, $t.a * 1.05 ));
                UnityEngine.RenderSettings.ambientEquatorColor = MeshKit.Hex("#d8cdbf");
                UnityEngine.RenderSettings.ambientGroundColor = MeshKit.Hex("#b49a78");
                // web build: our shaders don't get Unity's sky light there, so hand it over ourselves (converted)
                {
                    var c = HHGame.Lin(UnityEngine.RenderSettings.ambientSkyColor.$clone());
                    UnityEngine.Shader.SetGlobalVector$1("_HHSky", new pc.Vec4( c.r, c.g, c.b, 1 ));
                }
                {
                    var c1 = HHGame.Lin(UnityEngine.RenderSettings.ambientEquatorColor.$clone());
                    UnityEngine.Shader.SetGlobalVector$1("_HHEquator", new pc.Vec4( c1.r, c1.g, c1.b, 1 ));
                }
                {
                    var c2 = HHGame.Lin(UnityEngine.RenderSettings.ambientGroundColor.$clone());
                    UnityEngine.Shader.SetGlobalVector$1("_HHGround", new pc.Vec4( c2.r, c2.g, c2.b, 1 ));
                }

            },
            /*HHGame.SetupLook end.*/

            /*HHGame.UpdateFocus start.*/
            /**
             * @instance
             * @private
             * @this HHGame
             * @memberof HHGame
             * @param   {number}    rdt
             * @return  {void}
             */
            UpdateFocus: function (rdt) {
if ( TRACE ) { TRACE( "HHGame#UpdateFocus", this ); }
 },
            /*HHGame.UpdateFocus end.*/

            /*HHGame.UpdateUI start.*/
            UpdateUI: function (rdt) {
if ( TRACE ) { TRACE( "HHGame#UpdateUI", this ); }

                this.ui.SetCaption(this.Caption());
                this.ui.SetRec(this.danceHook && (this.phase === HHGame.Phase.Intro || this.phase === HHGame.Phase.Eat), this.t, this.danceHook && this.phase === HHGame.Phase.Intro && this.manStage === 0);
                this.ui.SetProgress(this.eaten / this.total, this.phase === HHGame.Phase.Play, this.mode === HHGame.Mode.Play ? UnityEngine.Mathf.Max(0, Math.ceil(this.playSeconds - this.pt)) : -1);
                var showLvl = this.hole.isActiveAndEnabled && this.phase === HHGame.Phase.Play && this.ended == null;
                this.ui.SetLevel(showLvl, this.hole.pos.$clone().sub( this.CamDown.$clone().clone().scale( (this.hole.R + 0.3) ) ), ((Math.floor((this.hole.R - this.startRadius) * 1.6) + 1) | 0));
                var man = this.city.man;
                var bang = !this.danceHook && !this.chaseHook && ((this.phase === HHGame.Phase.Intro && this.manStage >= 1) || (this.phase === HHGame.Phase.Eat && this.pt < 0.6));
                var mark = this.chaseHook && UnityEngine.MonoBehaviour.op_Inequality(man, null) && man.state === Eatable.State.Idle && (this.phase === HHGame.Phase.Play || (this.phase === HHGame.Phase.Reveal && this.pt > 0.6)) && this.ended == null;
                this.ui.SetTarget(mark, UnityEngine.MonoBehaviour.op_Inequality(man, null) ? man.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 2.4 ) ) : pc.Vec3.ZERO.clone(), this.chase === 2 && this.mode === HHGame.Mode.AdFail && this.city.tower.wob > 0.3 ? "SO CLOSE!" : "CATCH HIM!");
                this.ui.SetBang(bang && UnityEngine.MonoBehaviour.op_Inequality(man, null), UnityEngine.MonoBehaviour.op_Inequality(man, null) ? man.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 2.1 ) ) : pc.Vec3.ZERO.clone());
                if (this.mode !== HHGame.Mode.Play && (this.phase === HHGame.Phase.Play || this.phase === HHGame.Phase.Reveal) && this.ended == null) {
                    var a = this.phase === HHGame.Phase.Reveal ? Math.max(0, Math.min(1, this.pt / 1.9)) : 1;
                    var want = new pc.Vec2( 0.5 + this.mv.x * 0.16, 0.78 + this.mv.y * 0.16 * this.ui.Size.x / this.ui.Size.y );
                    this.fingerPos = new pc.Vec2().lerp( this.fingerPos, want, UnityEngine.Mathf.Min(1, rdt * 8) );
                    this.ui.SetFinger(a, this.fingerPos, this.mv.lengthSq() > 0.05);
                } else if (this.mode === HHGame.Mode.Play && this.phase === HHGame.Phase.Play && this.ended == null) {
                    this.idleT += rdt;
                    var show = !this.touched ? this.pt > 0.2 : this.idleT > 3.0;
                    var k = HHGame.RealTime * 2.2;
                    var demo = new pc.Vec2( 0.5 + Math.sin(k) * 0.22, 0.7 + Math.sin(k * 2) * 0.06 );
                    if (show) {
                        this.fingerPos = new pc.Vec2().lerp( this.fingerPos, demo, UnityEngine.Mathf.Min(1, rdt * 10) );
                    }
                    this.ui.SetFinger(show ? 1 : 0, this.fingerPos, show);
                } else {
                    this.ui.SetFinger(0, this.fingerPos, false);
                }
            },
            /*HHGame.UpdateUI end.*/

            /*HHGame.Caption start.*/
            Caption: function () {
if ( TRACE ) { TRACE( "HHGame#Caption", this ); }

                // the ad tells its story with pictures, not words; only the "how to play" tip stays when you play
                if (this.mode === HHGame.Mode.Play && this.phase === HHGame.Phase.Play && this.pt < 3.5) {
                    return "Drag to move. Eat to grow!";
                }
                return "";
            },
            /*HHGame.Caption end.*/

            /*HHGame.MakeSounds start.*/
            MakeSounds: function () {
if ( TRACE ) { TRACE( "HHGame#MakeSounds", this ); }

                this.voices = System.Array.init(8, null, UnityEngine.AudioSource);
                for (var i = 0; i < this.voices.length; i = (i + 1) | 0) {
                    this.voices[i] = this.gameObject.AddComponent(UnityEngine.AudioSource);
                    this.voices[i].playOnAwake = false;
                }
                this.blip = HHGame.Snd("blip");
                this.boom = HHGame.Snd("boom");
                this.whoosh = HHGame.Snd("whoosh");
                this.gulp = HHGame.Snd("gulp");
                this.ding = HHGame.Snd("ding");
                this.plop = HHGame.Snd("plop");
                this.yelp = HHGame.Snd("yelp");
                this.scream = HHGame.Snd("scream");
                this.shout = HHGame.Snd("shout");
                this.music = this.gameObject.AddComponent(UnityEngine.AudioSource);
                this.music.clip = HHGame.Snd("music");
                this.music.loop = true;
                this.music.volume = 0.35;
                this.music.playOnAwake = false;
            },
            /*HHGame.MakeSounds end.*/

            /*HHGame.Play start.*/
            Play: function (c, vol, pitch) {
if ( TRACE ) { TRACE( "HHGame#Play", this ); }

                if (c == null) {
                    return;
                }
                var v = this.voices[Bridge.identity(this.voice, ((this.voice = (this.voice + 1) | 0))) % this.voices.length];
                v.pitch = pitch;
                v.PlayOneShot$1(c, vol);
            },
            /*HHGame.Play end.*/


        }
    });
    /*HHGame end.*/

    /*HHGame+Mode start.*/
    Bridge.define("HHGame.Mode", {
        $kind: 1006,
        statics: {
            fields: {
                Play: 0,
                AdWin: 1,
                AdFail: 2
            }
        }
    });
    /*HHGame+Mode end.*/

    /*HHGame+Phase start.*/
    Bridge.define("HHGame.Phase", {
        $kind: 1006,
        statics: {
            fields: {
                Intro: 0,
                Eat: 1,
                Reveal: 2,
                Play: 3,
                End: 4
            }
        }
    });
    /*HHGame+Phase end.*/

    /*Hole start.*/
    /**
     * @public
     * @class Hole
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("Hole", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Depth: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "Hole#init", this ); }

                    this.Depth = 40.0;
                }
            },
            methods: {
                /*Hole.Create:static start.*/
                Create: function (parent) {
if ( TRACE ) { TRACE( "Hole#Create", this ); }

                    var go = new UnityEngine.GameObject.$ctor2("Hole");
                    go.transform.SetParent(parent, false);
                    var h = go.AddComponent(Hole);
                    h.Build();
                    return h;
                },
                /*Hole.Create:static end.*/


            }
        },
        fields: {
            R: 0,
            TargetRadius: 0,
            pos: null,
            look: null,
            glowMat: null,
            rimMat: null,
            waveMat: null,
            inside: null,
            bottomMat: null,
            spinPhase: 0,
            wave: null,
            punch: 0,
            waveT: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Hole#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.R = 0.01;
                this.TargetRadius = 0.9;
                this.waveT = 9;
            }
        },
        methods: {
            /*Hole.Build start.*/
            Build: function () {
if ( TRACE ) { TRACE( "Hole#Build", this ); }

                var $t, $t1;
                this.look = new UnityEngine.GameObject.$ctor2("Look").transform;
                this.look.SetParent(this.transform, false);

                var mask = MeshKit.Part(MeshKit.Disc(), this.look, new pc.Vec3( 0, 0.002, 0 ), new pc.Vec3( 1, 1, 1 ), ($t = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/HoleMask")), $t.renderQueue = 1990, $t)); // playable: Luna needs the draw order set by hand
                mask.GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;

                this.inside = ($t = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/HoleInside")), $t.renderQueue = 2000, $t);
                this.inside.SetFloat$1("_Fade", 6);
                this.inside.SetColor$1("_Top", new pc.Color( 0.42, 0.16, 0.6, 1 ));
                this.inside.SetColor$1("_Lip", new pc.Color( 0.95, 0.45, 0.9, 1 ));
                this.inside.SetColor$1("_Bottom", new pc.Color( 0, 0, 0, 1 )); // playable: Luna does not fill in the shader's default numbers
                this.bottomMat = ($t = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/HoleBottom")), $t.renderQueue = 2000, $t);
                this.bottomMat.SetColor$1("_Arm", new pc.Color( 0.32, 0.08, 0.5, 1 ));
                this.bottomMat.SetColor$1("_Core", new pc.Color( 0.75, 0.25, 0.9, 1 ));
                var tube = MeshKit.Part(MeshKit.Tube(), this.look, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, Hole.Depth, 1 ), this.inside);
                var bottom = MeshKit.Part(MeshKit.Disc(), this.look, new pc.Vec3( 0, -39.9, 0 ), new pc.Vec3( 1, 1, 1 ), this.bottomMat);
                $t = Bridge.getEnumerator(System.Array.init([tube, bottom], UnityEngine.Transform));
                try {
                    while ($t.moveNext()) {
                        var t = $t.Current;
                        var r = t.GetComponent(UnityEngine.MeshRenderer);
                        r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                        r.receiveShadows = false;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }

                this.rimMat = ($t1 = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/HoleRim")), $t1.renderQueue = 2990, $t1);
                this.rimMat.SetColor$1("_Color", MeshKit.Hex("#ff3fa4"));
                this.rimMat.SetColor$1("_Hot", new pc.Color( 1.0, 0.9, 0.97, 1 ));
                this.rimMat.SetFloat$1("_Boost", 1.6);
                this.glowMat = ($t1 = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/Glow")), $t1.renderQueue = 2995, $t1);
                this.glowMat.SetFloat$1("_Boost", 1.6);
                this.glowMat.SetColor$1("_Color", MeshKit.Hex("#ff3fa4"));
                MeshKit.Part(MeshKit.Ring(0.99, 1.09, 1, 0), this.look, new pc.Vec3( 0, 0.03, 0 ), new pc.Vec3( 1, 1, 1 ), this.rimMat).GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                MeshKit.Part(MeshKit.Ring(1.07, 1.35, 0.45, 0), this.look, new pc.Vec3( 0, 0.025, 0 ), new pc.Vec3( 1, 1, 1 ), this.glowMat).GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;

                // shockwave ring (level up): grows out from the rim and fades
                this.waveMat = ($t1 = new UnityEngine.Material.$ctor2(UnityEngine.Shader.Find("HungryHole/Glow")), $t1.renderQueue = 3000, $t1);
                this.waveMat.SetFloat$1("_Boost", 1.6);
                this.waveMat.SetColor$1("_Color", new pc.Color( 1.0, 0.85, 0.95, 0 ));
                this.wave = MeshKit.Part(MeshKit.Ring(0.92, 1.0, 1, 0.2), this.transform, new pc.Vec3( 0, 0.04, 0 ), new pc.Vec3( 1, 1, 1 ), this.waveMat).transform;
                this.wave.GetComponent(UnityEngine.MeshRenderer).shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                this.wave.gameObject.SetActive(false);
            },
            /*Hole.Build end.*/

            /*Hole.Gulp start.*/
            /**
             * @instance
             * @public
             * @this Hole
             * @memberof Hole
             * @param   {number}    s
             * @return  {void}
             */
            Gulp: function (s) {
if ( TRACE ) { TRACE( "Hole#Gulp", this ); }

                this.punch = UnityEngine.Mathf.Max(this.punch, s);
            },
            /*Hole.Gulp end.*/

            /*Hole.Shockwave start.*/
            Shockwave: function () {
if ( TRACE ) { TRACE( "Hole#Shockwave", this ); }

                this.waveT = 0;
                this.wave.gameObject.SetActive(true);
            },
            /*Hole.Shockwave end.*/

            /*Hole.SetVisible start.*/
            SetVisible: function (v) {
if ( TRACE ) { TRACE( "Hole#SetVisible", this ); }

                this.look.gameObject.SetActive(v);
            },
            /*Hole.SetVisible end.*/

            /*Hole.Teleport start.*/
            Teleport: function (p) {
if ( TRACE ) { TRACE( "Hole#Teleport", this ); }

                this.pos = p.$clone();
                this.transform.position = p.$clone();
            },
            /*Hole.Teleport end.*/

            /*Hole.Place start.*/
            /**
             * @instance
             * @public
             * @this Hole
             * @memberof Hole
             * @return  {void}
             */
            Place: function () {
if ( TRACE ) { TRACE( "Hole#Place", this ); }

                this.transform.position = this.pos.$clone();
                this.R += (this.TargetRadius - this.R) * UnityEngine.Mathf.Min(1, UnityEngine.Time.deltaTime * 5);
                var dt = HHGame.RealDt;
                this.punch *= UnityEngine.Mathf.Exp(-dt * 8);
                var s = this.R * (1 + this.punch * 0.15);
                this.look.localScale = new pc.Vec3( s, 1, s );
                this.rimMat.SetFloat$1("_Boost", 1.6 + this.punch * 2.5);
                this.spinPhase += UnityEngine.Time.deltaTime * (1 + this.punch * 4); // swirls faster right after a bite (and slows in slow motion)
                this.inside.SetFloat$1("_Phase", this.spinPhase);
                this.bottomMat.SetFloat$1("_Phase", this.spinPhase);
                var c = this.glowMat.GetColor$1("_Color");
                c.a = UnityEngine.Mathf.Min(1, 0.75 + Math.sin(HHGame.RealTime * 5) * 0.25 + this.punch);
                this.glowMat.SetColor$1("_Color", c);

                if (this.waveT < 0.6) {
                    this.waveT += dt;
                    var k = Math.max(0, Math.min(1, this.waveT / 0.6)), ws = this.R * pc.math.lerp(1, 2.4, 1 - (1 - k) * (1 - k));
                    this.wave.localScale = new pc.Vec3( ws, 1, ws );
                    this.waveMat.SetColor$1("_Color", new pc.Color( 1.0, 0.85, 0.95, 1 - k ));
                    if (this.waveT >= 0.6) {
                        this.wave.gameObject.SetActive(false);
                    }
                }
            },
            /*Hole.Place end.*/


        }
    });
    /*Hole end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*MeshKit start.*/
    /**
     * @static
     * @abstract
     * @public
     * @class MeshKit
     */
    Bridge.define("MeshKit", {
        statics: {
            fields: {
                mats: null,
                lit: null,
                cube: null,
                meshes: null
            },
            props: {
                Cube: {
                    get: function () {
if ( TRACE ) { TRACE( "MeshKit#Cube#get", this ); }

                        if (MeshKit.cube == null) {
                            var g = UnityEngine.GameObject.CreatePrimitive(UnityEngine.PrimitiveType.Cube);
                            MeshKit.cube = g.GetComponent(UnityEngine.MeshFilter).sharedMesh;
                            UnityEngine.Object.DestroyImmediate(g);
                        }
                        return MeshKit.cube;
                    }
                }
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "MeshKit#init", this ); }

                    this.mats = new (System.Collections.Generic.Dictionary$2(System.String,UnityEngine.Material)).ctor();
                    this.meshes = new (System.Collections.Generic.Dictionary$2(System.String,UnityEngine.Mesh)).ctor();
                }
            },
            methods: {
                /*MeshKit.Hex:static start.*/
                Hex: function (h) {
if ( TRACE ) { TRACE( "MeshKit#Hex", this ); }

                    var c = { v : new UnityEngine.Color() };
                    UnityEngine.ColorUtility.TryParseHtmlString(h, c);
                    return c.v.$clone();
                },
                /*MeshKit.Hex:static end.*/

                /*MeshKit.ToonDefaults:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {UnityEngine.Material}    m
                 * @return  {UnityEngine.Material}
                 */
                ToonDefaults: function (m) {
if ( TRACE ) { TRACE( "MeshKit#ToonDefaults", this ); }

                    m.renderQueue = 2000;
                    m.SetColor$1("_BaseColor", new pc.Color( 1, 1, 1, 1 ));
                    m.SetFloat$1("_Wrap", 0.45);
                    m.SetColor$1("_ShadowTint", new pc.Color( 0.62, 0.62, 0.9, 1 ));
                    m.SetFloat$1("_Rim", 0.55);
                    m.SetColor$1("_RimColor", new pc.Color( 1.0, 0.97, 0.9, 1 ));
                    m.SetFloat$1("_Spec", 0.12);
                    m.SetFloat$1("_Gloss", 28);
                    m.SetFloat$1("_Ambient", 1);
                    m.SetColor$1("_EmissionColor", new pc.Color( 0, 0, 0, 0 ));
                    return m;
                },
                /*MeshKit.ToonDefaults:static end.*/

                /*MeshKit.Mat$1:static start.*/
                Mat$1: function (c, smooth) {
if ( TRACE ) { TRACE( "MeshKit#Mat$1", this ); }

                    var $t;
                    if (smooth === void 0) { smooth = 0.25; }
                    var k = Math.round(c.r * 255) + "," + Math.round(c.g * 255) + "," + Math.round(c.b * 255) + "," + Math.round(c.a * 255) + "_" + System.Single.format(smooth);
                    var m = { };
                    if (MeshKit.mats.tryGetValue(k, m)) {
                        return m.v;
                    }
                    if (MeshKit.lit == null) {
                        MeshKit.lit = UnityEngine.Shader.Find("HungryHole/SoftToon") || UnityEngine.Shader.Find("Universal Render Pipeline/Lit");
                    }
                    m.v = MeshKit.ToonDefaults(($t = new UnityEngine.Material.$ctor2(MeshKit.lit), $t.name = "Toon " + (k || ""), $t));
                    m.v.SetColor$1("_BaseColor", c);
                    m.v.SetFloat$1("_Smoothness", smooth);
                    m.v.SetFloat$1("_Spec", pc.math.lerp(0.05, 0.45, smooth));
                    MeshKit.mats.setItem(k, m.v);
                    return m.v;
                },
                /*MeshKit.Mat$1:static end.*/

                /*MeshKit.Mat:static start.*/
                Mat: function (hex, smooth) {
if ( TRACE ) { TRACE( "MeshKit#Mat", this ); }

                    if (smooth === void 0) { smooth = 0.25; }
                    return MeshKit.Mat$1(MeshKit.Hex(hex), smooth);
                },
                /*MeshKit.Mat:static end.*/

                /*MeshKit.Toon:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {UnityEngine.Material}    orig     
                 * @param   {number}                  shine    
                 * @param   {number}                  rim
                 * @return  {UnityEngine.Material}
                 */
                Toon: function (orig, shine, rim) {
if ( TRACE ) { TRACE( "MeshKit#Toon", this ); }

                    var $t;
                    if (shine === void 0) { shine = 0.08; }
                    if (rim === void 0) { rim = 0.55; }
                    var sh = UnityEngine.Shader.Find("HungryHole/SoftToon");
                    if (sh == null || orig == null) {
                        return orig;
                    }
                    var m = MeshKit.ToonDefaults(($t = new UnityEngine.Material.$ctor2(sh), $t.name = (orig.name || "") + " (toon)", $t));
                    if (orig.HasProperty$1("_BaseMap") && orig.GetTexture$1("_BaseMap") != null) {
                        m.SetTexture$1("_BaseMap", orig.GetTexture$1("_BaseMap"));
                        // (playable: Luna reads texture scale/offset back as zero, so keep the default 1/0)
                    } else if (orig.HasProperty$1("_MainTex") && orig.GetTexture$1("_MainTex") != null) {
                        m.SetTexture$1("_BaseMap", orig.GetTexture$1("_MainTex"));
                    }
                    if (orig.HasProperty$1("_BaseColor")) {
                        m.SetColor$1("_BaseColor", orig.GetColor$1("_BaseColor"));
                    } else {
                        if (orig.HasProperty$1("_Color")) {
                            m.SetColor$1("_BaseColor", orig.GetColor$1("_Color"));
                        }
                    }
                    m.SetFloat$1("_Spec", shine);
                    m.SetFloat$1("_Rim", rim);
                    return m;
                },
                /*MeshKit.Toon:static end.*/

                /*MeshKit.Emissive:static start.*/
                Emissive: function (hex, glowHex, power) {
if ( TRACE ) { TRACE( "MeshKit#Emissive", this ); }

                    var $t;
                    if (power === void 0) { power = 1.5; }
                    var m = new UnityEngine.Material.$ctor1(MeshKit.Mat(hex));
                    m.EnableKeyword("_EMISSION");
                    m.SetColor$1("_EmissionColor", ($t = MeshKit.Hex(glowHex), new pc.Color( $t.r * power, $t.g * power, $t.b * power, $t.a * power )));
                    return m;
                },
                /*MeshKit.Emissive:static end.*/

                /*MeshKit.TexMat:static start.*/
                TexMat: function (t, tiling, smooth) {
if ( TRACE ) { TRACE( "MeshKit#TexMat", this ); }

                    if (smooth === void 0) { smooth = 0.45; }
                    var m = new UnityEngine.Material.$ctor1(MeshKit.Mat$1(new pc.Color( 1, 1, 1, 1 ), smooth));
                    m.SetTexture$1("_BaseMap", t);
                    m.SetTextureScale$1("_BaseMap", tiling);
                    return m;
                },
                /*MeshKit.TexMat:static end.*/

                /*MeshKit.Part:static start.*/
                Part: function (mesh, parent, pos, scale, mat, euler) {
if ( TRACE ) { TRACE( "MeshKit#Part", this ); }

                    if (euler === void 0) { euler = new UnityEngine.Vector3(); }
                    var g = new UnityEngine.GameObject.$ctor2(mesh.name);
                    g.transform.SetParent(parent, false);
                    g.transform.localPosition = pos.$clone();
                    g.transform.localScale = scale.$clone();
                    g.transform.localEulerAngles = euler.$clone();
                    g.AddComponent(UnityEngine.MeshFilter).sharedMesh = mesh;
                    var r = g.AddComponent(UnityEngine.MeshRenderer);
                    r.sharedMaterial = mat;
                    return g.transform;
                },
                /*MeshKit.Part:static end.*/

                /*MeshKit.Box:static start.*/
                Box: function (p, w, h, d, m, x, y, z) {
if ( TRACE ) { TRACE( "MeshKit#Box", this ); }

                    if (x === void 0) { x = 0.0; }
                    if (y === void 0) { y = 0.0; }
                    if (z === void 0) { z = 0.0; }
                    return MeshKit.Part(MeshKit.Cube, p, new pc.Vec3( x, y, z ), new pc.Vec3( w, h, d ), m);
                },
                /*MeshKit.Box:static end.*/

                /*MeshKit.Cyl:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {UnityEngine.Transform}    p      
                 * @param   {number}                   rt     
                 * @param   {number}                   rb     
                 * @param   {number}                   h      
                 * @param   {UnityEngine.Material}     m      
                 * @param   {number}                   x      
                 * @param   {number}                   y      
                 * @param   {number}                   z      
                 * @param   {number}                   seg
                 * @return  {UnityEngine.Transform}
                 */
                Cyl: function (p, rt, rb, h, m, x, y, z, seg) {
if ( TRACE ) { TRACE( "MeshKit#Cyl", this ); }

                    if (x === void 0) { x = 0.0; }
                    if (y === void 0) { y = 0.0; }
                    if (z === void 0) { z = 0.0; }
                    if (seg === void 0) { seg = 12; }
                    return MeshKit.Part(MeshKit.Frustum(rt, rb, h, seg), p, new pc.Vec3( x, y, z ), new pc.Vec3( 1, 1, 1 ), m);
                },
                /*MeshKit.Cyl:static end.*/

                /*MeshKit.Ball:static start.*/
                Ball: function (p, r, m, x, y, z, detail) {
if ( TRACE ) { TRACE( "MeshKit#Ball", this ); }

                    if (x === void 0) { x = 0.0; }
                    if (y === void 0) { y = 0.0; }
                    if (z === void 0) { z = 0.0; }
                    if (detail === void 0) { detail = 1; }
                    return MeshKit.Part(MeshKit.Ico(detail), p, new pc.Vec3( x, y, z ), new pc.Vec3( 1, 1, 1 ).clone().scale( r ), m);
                },
                /*MeshKit.Ball:static end.*/

                /*MeshKit.Frustum:static start.*/
                Frustum: function (rt, rb, h, seg) {
if ( TRACE ) { TRACE( "MeshKit#Frustum", this ); }

                    var $t;
                    var k = System.String.format("fr{0}_{1}_{2}_{3}", Bridge.box(rt, System.Single, System.Single.format, System.Single.getHashCode), Bridge.box(rb, System.Single, System.Single.format, System.Single.getHashCode), Bridge.box(h, System.Single, System.Single.format, System.Single.getHashCode), Bridge.box(seg, System.Int32));
                    var cached = { };
                    if (MeshKit.meshes.tryGetValue(k, cached)) {
                        return cached.v;
                    }
                    var b = new MeshKit.Builder();
                    var hy = h / 2.0;
                    var inside = pc.Vec3.ZERO.clone();
                    for (var i = 0; i < seg; i = (i + 1) | 0) {
                        var a0 = i * UnityEngine.Mathf.PI * 2 / seg, a1 = (((i + 1) | 0)) * UnityEngine.Mathf.PI * 2 / seg;
                        var d0 = new pc.Vec3( Math.cos(a0), 0, Math.sin(a0) );
                        var d1 = new pc.Vec3( Math.cos(a1), 0, Math.sin(a1) );
                        var b0 = d0.$clone().clone().scale( rb ).sub( pc.Vec3.UP.clone().clone().scale( hy ) ), b1 = d1.$clone().clone().scale( rb ).sub( pc.Vec3.UP.clone().clone().scale( hy ) );
                        var t0 = d0.$clone().clone().scale( rt ).add( pc.Vec3.UP.clone().clone().scale( hy ) ), t1 = d1.$clone().clone().scale( rt ).add( pc.Vec3.UP.clone().clone().scale( hy ) );
                        b.Tri(b0.$clone(), b1.$clone(), t1.$clone(), inside.$clone());
                        b.Tri(b0.$clone(), t1.$clone(), t0.$clone(), inside.$clone());
                        if (rt > 0) {
                            b.Tri(pc.Vec3.UP.clone().clone().scale( hy ), t0.$clone(), t1.$clone(), inside.$clone());
                        }
                        if (rb > 0) {
                            b.Tri(pc.Vec3.UP.clone().scale( -1 ).clone().scale( hy ), b0.$clone(), b1.$clone(), inside.$clone());
                        }
                    }
                    return ($t = b.Build("Frustum"), MeshKit.meshes.setItem(k, $t), $t);
                },
                /*MeshKit.Frustum:static end.*/

                /*MeshKit.Ico:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {number}              detail
                 * @return  {UnityEngine.Mesh}
                 */
                Ico: function (detail) {
if ( TRACE ) { TRACE( "MeshKit#Ico", this ); }

                    var $t, $t1, $t2, $t3;
                    var k = "ico" + detail;
                    var cached = { };
                    if (MeshKit.meshes.tryGetValue(k, cached)) {
                        return cached.v;
                    }
                    var p = (Bridge.Int.div((((1 + Math.sqrt(5)) | 0)), 2)) | 0;
                    var pts = function (_o1) {
                            _o1.add(new pc.Vec3( -1, p, 0 ));
                            _o1.add(new pc.Vec3( 1, p, 0 ));
                            _o1.add(new pc.Vec3( -1, -p, 0 ));
                            _o1.add(new pc.Vec3( 1, -p, 0 ));
                            _o1.add(new pc.Vec3( 0, -1, p ));
                            _o1.add(new pc.Vec3( 0, 1, p ));
                            _o1.add(new pc.Vec3( 0, -1, -p ));
                            _o1.add(new pc.Vec3( 0, 1, -p ));
                            _o1.add(new pc.Vec3( p, 0, -1 ));
                            _o1.add(new pc.Vec3( p, 0, 1 ));
                            _o1.add(new pc.Vec3( -p, 0, -1 ));
                            _o1.add(new pc.Vec3( -p, 0, 1 ));
                            return _o1;
                        }(new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor());
                    for (var i = 0; i < pts.Count; i = (i + 1) | 0) {
                        pts.setItem(i, pts.getItem(i).$clone().clone().normalize().$clone());
                    }
                    var faces = function (_o2) {
                            _o2.add(System.Array.init([0, 11, 5], System.Int32));
                            _o2.add(System.Array.init([0, 5, 1], System.Int32));
                            _o2.add(System.Array.init([0, 1, 7], System.Int32));
                            _o2.add(System.Array.init([0, 7, 10], System.Int32));
                            _o2.add(System.Array.init([0, 10, 11], System.Int32));
                            _o2.add(System.Array.init([1, 5, 9], System.Int32));
                            _o2.add(System.Array.init([5, 11, 4], System.Int32));
                            _o2.add(System.Array.init([11, 10, 2], System.Int32));
                            _o2.add(System.Array.init([10, 7, 6], System.Int32));
                            _o2.add(System.Array.init([7, 1, 8], System.Int32));
                            _o2.add(System.Array.init([3, 9, 4], System.Int32));
                            _o2.add(System.Array.init([3, 4, 2], System.Int32));
                            _o2.add(System.Array.init([3, 2, 6], System.Int32));
                            _o2.add(System.Array.init([3, 6, 8], System.Int32));
                            _o2.add(System.Array.init([3, 8, 9], System.Int32));
                            _o2.add(System.Array.init([4, 9, 5], System.Int32));
                            _o2.add(System.Array.init([2, 4, 11], System.Int32));
                            _o2.add(System.Array.init([6, 2, 10], System.Int32));
                            _o2.add(System.Array.init([8, 6, 7], System.Int32));
                            _o2.add(System.Array.init([9, 8, 1], System.Int32));
                            return _o2;
                        }(new (System.Collections.Generic.List$1(System.Array.type(System.Int32))).ctor());
                    var tris = new (System.Collections.Generic.List$1(System.Array.type(UnityEngine.Vector3))).ctor();
                    $t = Bridge.getEnumerator(faces);
                    try {
                        while ($t.moveNext()) {
                            var f = $t.Current;
                            tris.add(System.Array.init([pts.getItem(f[0]).$clone(), pts.getItem(f[1]).$clone(), pts.getItem(f[2]).$clone()], UnityEngine.Vector3));
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    for (var d = 0; d < detail; d = (d + 1) | 0) {
                        var next = new (System.Collections.Generic.List$1(System.Array.type(UnityEngine.Vector3))).ctor();
                        $t1 = Bridge.getEnumerator(tris);
                        try {
                            while ($t1.moveNext()) {
                                var t = $t1.Current;
                                var ab = ((t[0].$clone().add( t[1] )).scale( 1.0 / ( 2 ) )).clone().normalize().$clone(), bc = ((t[1].$clone().add( t[2] )).scale( 1.0 / ( 2 ) )).clone().normalize().$clone(), ca = ((t[2].$clone().add( t[0] )).scale( 1.0 / ( 2 ) )).clone().normalize().$clone();
                                next.add(System.Array.init([t[0].$clone(), ab.$clone(), ca.$clone()], UnityEngine.Vector3));
                                next.add(System.Array.init([ab.$clone(), t[1].$clone(), bc.$clone()], UnityEngine.Vector3));
                                next.add(System.Array.init([ca.$clone(), bc.$clone(), t[2].$clone()], UnityEngine.Vector3));
                                next.add(System.Array.init([ab.$clone(), bc.$clone(), ca.$clone()], UnityEngine.Vector3));
                            }
                        } finally {
                            if (Bridge.is($t1, System.IDisposable)) {
                                $t1.System$IDisposable$Dispose();
                            }
                        }
                        tris = next;
                    }
                    var b = new MeshKit.Builder();
                    $t2 = Bridge.getEnumerator(tris);
                    try {
                        while ($t2.moveNext()) {
                            var t1 = $t2.Current;
                            b.Tri(t1[0].$clone(), t1[1].$clone(), t1[2].$clone(), pc.Vec3.ZERO.clone());
                        }
                    } finally {
                        if (Bridge.is($t2, System.IDisposable)) {
                            $t2.System$IDisposable$Dispose();
                        }
                    }
                    return ($t3 = b.Build("Ico"), MeshKit.meshes.setItem(k, $t3), $t3);
                },
                /*MeshKit.Ico:static end.*/

                /*MeshKit.Disc:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {number}              seg
                 * @return  {UnityEngine.Mesh}
                 */
                Disc: function (seg) {
if ( TRACE ) { TRACE( "MeshKit#Disc", this ); }

                    if (seg === void 0) { seg = 64; }
                    var b = new MeshKit.Builder();
                    for (var i = 0; i < seg; i = (i + 1) | 0) {
                        var a0 = i * UnityEngine.Mathf.PI * 2 / seg, a1 = (((i + 1) | 0)) * UnityEngine.Mathf.PI * 2 / seg;
                        b.Tri(pc.Vec3.ZERO.clone(), new pc.Vec3( Math.cos(a1), 0, Math.sin(a1) ), new pc.Vec3( Math.cos(a0), 0, Math.sin(a0) ), pc.Vec3.DOWN.clone());
                    }
                    return b.Build("Disc");
                },
                /*MeshKit.Disc:static end.*/

                /*MeshKit.Ring:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {number}              r0     
                 * @param   {number}              r1     
                 * @param   {number}              a0     
                 * @param   {number}              a1     
                 * @param   {number}              seg
                 * @return  {UnityEngine.Mesh}
                 */
                Ring: function (r0, r1, a0, a1, seg) {
if ( TRACE ) { TRACE( "MeshKit#Ring", this ); }

                    var $t;
                    if (seg === void 0) { seg = 96; }
                    var m = ($t = new UnityEngine.Mesh.ctor(), $t.name = "Ring", $t);
                    var v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                    var c = new (System.Collections.Generic.List$1(UnityEngine.Color)).ctor();
                    var t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                    for (var i = 0; i <= seg; i = (i + 1) | 0) {
                        var a = i * UnityEngine.Mathf.PI * 2 / seg;
                        var d = new pc.Vec3( Math.cos(a), 0, Math.sin(a) );
                        v.add(d.$clone().clone().scale( r0 ));
                        c.add(new pc.Color( 1, 1, 1, a0 ));
                        v.add(d.$clone().clone().scale( r1 ));
                        c.add(new pc.Color( 1, 1, 1, a1 ));
                        if (i < seg) {
                            var k = Bridge.Int.mul(i, 2);
                            t.AddRange(System.Array.init([k, ((k + 1) | 0), ((k + 3) | 0), k, ((k + 3) | 0), ((k + 2) | 0)], System.Int32));
                        }
                    }
                    m.SetVertices(v);
                    m.SetColors(c);
                    m.SetTriangles(t, 0);
                    m.RecalculateNormals();
                    m.RecalculateBounds();
                    return m;
                },
                /*MeshKit.Ring:static end.*/

                /*MeshKit.Tube:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {number}              seg
                 * @return  {UnityEngine.Mesh}
                 */
                Tube: function (seg) {
if ( TRACE ) { TRACE( "MeshKit#Tube", this ); }

                    var $t;
                    if (seg === void 0) { seg = 64; }
                    var m = ($t = new UnityEngine.Mesh.ctor(), $t.name = "Tube", $t);
                    var v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                    var t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                    for (var i = 0; i <= seg; i = (i + 1) | 0) {
                        var a = i * UnityEngine.Mathf.PI * 2 / seg;
                        var d = new pc.Vec3( Math.cos(a), 0, Math.sin(a) );
                        v.add(d.$clone());
                        v.add(d.$clone().add( pc.Vec3.DOWN.clone() ));
                        if (i < seg) {
                            var k = Bridge.Int.mul(i, 2);
                            t.AddRange(System.Array.init([k, ((k + 1) | 0), ((k + 3) | 0), k, ((k + 3) | 0), ((k + 2) | 0)], System.Int32));
                        }
                    }
                    m.SetVertices(v);
                    m.SetTriangles(t, 0);
                    m.RecalculateNormals();
                    m.bounds = new pc.BoundingBox( new pc.Vec3( 0, -0.5, 0 ), new pc.Vec3( 2, 1, 2 ).scale( 0.5 ) );
                    return m;
                },
                /*MeshKit.Tube:static end.*/

                /*MeshKit.Quad:static start.*/
                /**
                 * @static
                 * @public
                 * @this MeshKit
                 * @memberof MeshKit
                 * @param   {number}              half
                 * @return  {UnityEngine.Mesh}
                 */
                Quad: function (half) {
if ( TRACE ) { TRACE( "MeshKit#Quad", this ); }

                    var $t;
                    var m = ($t = new UnityEngine.Mesh.ctor(), $t.name = "Ground", $t);
                    m.SetVertices(function (_o1) {
                            _o1.add(new pc.Vec3( -half, 0, -half ));
                            _o1.add(new pc.Vec3( -half, 0, half ));
                            _o1.add(new pc.Vec3( half, 0, half ));
                            _o1.add(new pc.Vec3( half, 0, -half ));
                            return _o1;
                        }(new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor()));
                    m.SetUVs(0, function (_o2) {
                            _o2.add(new pc.Vec2( 0, 0 ));
                            _o2.add(new pc.Vec2( 0, 1 ));
                            _o2.add(new pc.Vec2( 1, 1 ));
                            _o2.add(new pc.Vec2( 1, 0 ));
                            return _o2;
                        }(new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor()));
                    m.SetNormals(function (_o3) {
                            _o3.add(pc.Vec3.UP.clone());
                            _o3.add(pc.Vec3.UP.clone());
                            _o3.add(pc.Vec3.UP.clone());
                            _o3.add(pc.Vec3.UP.clone());
                            return _o3;
                        }(new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor()));
                    m.SetTriangles$2(System.Array.init([0, 1, 2, 0, 2, 3], System.Int32), 0);
                    m.RecalculateBounds();
                    return m;
                },
                /*MeshKit.Quad:static end.*/


            }
        }
    });
    /*MeshKit end.*/

    /*MeshKit+Builder start.*/
    Bridge.define("MeshKit.Builder", {
        $kind: 1002,
        fields: {
            v: null,
            n: null,
            t: null,
            c: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MeshKit.Builder#init", this ); }

                this.v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                this.n = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                this.t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                this.c = new (System.Collections.Generic.List$1(UnityEngine.Color)).ctor();
            }
        },
        methods: {
            /*MeshKit+Builder.Tri start.*/
            /**
             * @instance
             * @public
             * @this MeshKit.Builder
             * @memberof MeshKit.Builder
             * @param   {UnityEngine.Vector3}    a         
             * @param   {UnityEngine.Vector3}    b         
             * @param   {UnityEngine.Vector3}    d         
             * @param   {UnityEngine.Vector3}    inside
             * @return  {void}
             */
            Tri: function (a, b, d, inside) {
if ( TRACE ) { TRACE( "MeshKit.Builder#Tri", this ); }

                var nrm = new pc.Vec3().cross( b.$clone().sub( a ), d.$clone().sub( a ) );
                if (nrm.lengthSq() < 1E-10) {
                    return;
                }
                if (nrm.dot( (a.$clone().add( b ).add( d )).scale( 1.0 / ( 3.0 ) ).sub( inside ) ) < 0) {
                    var tmp = b.$clone();
                    b = d.$clone();
                    d = tmp.$clone();
                    nrm = nrm.$clone().scale( -1 );
                }
                nrm.normalize();
                var i = this.v.Count;
                this.v.add(a.$clone());
                this.v.add(b.$clone());
                this.v.add(d.$clone());
                this.n.add(nrm.$clone());
                this.n.add(nrm.$clone());
                this.n.add(nrm.$clone());
                this.t.add(i);
                this.t.add(((i + 1) | 0));
                this.t.add(((i + 2) | 0));
            },
            /*MeshKit+Builder.Tri end.*/

            /*MeshKit+Builder.Build start.*/
            Build: function (name) {
if ( TRACE ) { TRACE( "MeshKit.Builder#Build", this ); }

                var $t;
                var m = ($t = new UnityEngine.Mesh.ctor(), $t.name = name, $t);
                m.SetVertices(this.v);
                m.SetNormals(this.n);
                m.SetTriangles(this.t, 0);
                if (this.c.Count === this.v.Count) {
                    m.SetColors(this.c);
                }
                m.RecalculateBounds();
                return m;
            },
            /*MeshKit+Builder.Build end.*/


        }
    });
    /*MeshKit+Builder end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["UnityEngine","System","System.Collections.Generic","TMPro","UnityEngine.UI"];

    /*CityBuilder start.*/
    $m("CityBuilder", function () { return {"nested":[CityBuilder.Result,CityBuilder.Kind,CityBuilder.Fit],"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Build","is":true,"t":8,"pi":[{"n":"root","pt":$n[0].Transform,"ps":0}],"sn":"Build","rt":CityBuilder.Result,"p":[$n[0].Transform]},{"a":1,"n":"BuildGround","is":true,"t":8,"pi":[{"n":"root","pt":$n[0].Transform,"ps":0},{"n":"res","pt":CityBuilder.Result,"ps":1}],"sn":"BuildGround","rt":$n[1].Void,"p":[$n[0].Transform,CityBuilder.Result]},{"a":1,"n":"DressMan","is":true,"t":8,"pi":[{"n":"man","pt":Eatable,"ps":0}],"sn":"DressMan","rt":$n[1].Void,"p":[Eatable]},{"a":1,"n":"GirlModel","is":true,"t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"g","pt":$n[0].Transform,"ps":1}],"sn":"GirlModel","rt":$n[1].Boolean,"p":[Eatable,$n[0].Transform],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"GuardModel","is":true,"t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"g","pt":$n[0].Transform,"ps":1}],"sn":"GuardModel","rt":$n[1].Boolean,"p":[Eatable,$n[0].Transform],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"M","is":true,"t":8,"pi":[{"n":"hex","pt":$n[1].String,"ps":0},{"n":"s","dv":0.25,"o":true,"pt":$n[1].Single,"ps":1}],"sn":"M","rt":$n[0].Material,"p":[$n[1].String,$n[1].Single]},{"a":1,"n":"MakeGrid","is":true,"t":8,"sn":"MakeGrid","rt":$n[1].Void},{"a":1,"n":"MakeObject","is":true,"t":8,"pi":[{"n":"kind","pt":$n[1].String,"ps":0},{"n":"parent","pt":$n[0].Transform,"ps":1},{"n":"c","pt":$n[1].Int32,"ps":2},{"n":"h","pt":$n[1].Single,"ps":3}],"sn":"MakeObject","rt":Eatable,"p":[$n[1].String,$n[0].Transform,$n[1].Int32,$n[1].Single]},{"a":1,"n":"Model","is":true,"t":8,"pi":[{"n":"g","pt":$n[0].Transform,"ps":0},{"n":"path","pt":$n[1].String,"ps":1},{"n":"size","pt":$n[1].Single,"ps":2},{"n":"fit","pt":CityBuilder.Fit,"ps":3},{"n":"variant","dv":null,"o":true,"pt":$n[1].String,"ps":4},{"n":"yStretch","dv":1.0,"o":true,"pt":$n[1].Single,"ps":5},{"n":"yaw","dv":0.0,"o":true,"pt":$n[1].Single,"ps":6}],"sn":"Model","rt":$n[1].Single,"p":[$n[0].Transform,$n[1].String,$n[1].Single,CityBuilder.Fit,$n[1].String,$n[1].Single,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"PaintGround","is":true,"t":8,"pi":[{"n":"S","pt":$n[1].Int32,"ps":0}],"sn":"PaintGround","rt":$n[0].Texture2D,"p":[$n[1].Int32]},{"a":1,"n":"PersonModel","is":true,"t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"g","pt":$n[0].Transform,"ps":1},{"n":"name","pt":$n[1].String,"ps":2}],"sn":"PersonModel","rt":$n[1].Void,"p":[Eatable,$n[0].Transform,$n[1].String]},{"a":1,"n":"Pick","is":true,"t":8,"pi":[{"n":"a","pt":$n[1].Array.type(System.String),"ps":0},{"n":"n","pt":$n[1].Int32,"ps":1}],"sn":"Pick","rt":$n[1].String,"p":[$n[1].Array.type(System.String),$n[1].Int32]},{"a":1,"n":"PropMat","is":true,"t":8,"pi":[{"n":"path","pt":$n[1].String,"ps":0}],"sn":"PropMat","rt":$n[0].Material,"p":[$n[1].String]},{"a":1,"n":"RR","is":true,"t":8,"pi":[{"n":"a","pt":$n[1].Single,"ps":0},{"n":"b","pt":$n[1].Single,"ps":1}],"sn":"RR","rt":$n[1].Single,"p":[$n[1].Single,$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"RigModel","is":true,"t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"g","pt":$n[0].Transform,"ps":1},{"n":"path","pt":$n[1].String,"ps":2},{"n":"fitClip","pt":$n[1].String,"ps":3},{"n":"height","pt":$n[1].Single,"ps":4}],"sn":"RigModel","rt":$n[0].Animation,"p":[Eatable,$n[0].Transform,$n[1].String,$n[1].String,$n[1].Single]},{"a":1,"n":"Rnd","is":true,"t":8,"sn":"Rnd","rt":$n[1].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ThugModel","is":true,"t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"g","pt":$n[0].Transform,"ps":1}],"sn":"ThugModel","rt":$n[1].Boolean,"p":[Eatable,$n[0].Transform],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"TypeAt","is":true,"t":8,"pi":[{"n":"zi","pt":$n[1].Int32,"ps":0},{"n":"xi","pt":$n[1].Int32,"ps":1}],"sn":"TypeAt","rt":$n[1].String,"p":[$n[1].Int32,$n[1].Int32]},{"a":1,"n":"VariantMat","is":true,"t":8,"pi":[{"n":"kit","pt":$n[1].String,"ps":0},{"n":"variant","pt":$n[1].String,"ps":1},{"n":"orig","pt":$n[0].Material,"ps":2}],"sn":"VariantMat","rt":$n[0].Material,"p":[$n[1].String,$n[1].String,$n[0].Material]},{"a":1,"n":"BC","is":true,"t":4,"rt":$n[1].Array.type(System.Single),"sn":"BC","ro":true},{"a":1,"n":"BigCars","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"BigCars","ro":true},{"a":1,"n":"BuildingModels","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"BuildingModels","ro":true},{"a":1,"n":"BuildingTex","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"BuildingTex","ro":true},{"a":1,"n":"CarModels","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"CarModels","ro":true},{"a":1,"n":"CarProps","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"CarProps","ro":true},{"a":1,"n":"CarYaw","is":true,"t":4,"rt":$n[1].Single,"sn":"CarYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"GC","is":true,"t":4,"rt":$n[1].Array.type(System.Single),"sn":"GC","ro":true},{"a":2,"n":"GirlHero","is":true,"t":4,"rt":$n[1].Boolean,"sn":"GirlHero","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Half","is":true,"t":4,"rt":$n[1].Single,"sn":"Half","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"HouseModels","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"HouseModels","ro":true},{"a":1,"n":"HouseTex","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"HouseTex","ro":true},{"a":1,"n":"Kinds","is":true,"t":4,"rt":$n[2].Dictionary$2(System.String,CityBuilder.Kind),"sn":"Kinds","ro":true},{"a":1,"n":"ManModel","is":true,"t":4,"rt":$n[1].String,"sn":"ManModel"},{"a":1,"n":"People","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"People","ro":true},{"a":2,"n":"Roads","is":true,"t":4,"rt":$n[1].Array.type(System.Single),"sn":"Roads","ro":true},{"a":2,"n":"ThugHero","is":true,"t":4,"rt":$n[1].Boolean,"sn":"ThugHero","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"TreeProps","is":true,"t":4,"rt":$n[1].Array.type(System.String),"sn":"TreeProps","ro":true},{"a":1,"n":"Types","is":true,"t":4,"rt":$n[1].Array.type(System.String, 2),"sn":"Types","ro":true},{"a":2,"n":"Wrap","is":true,"t":4,"rt":$n[1].Single,"sn":"Wrap","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"grid","is":true,"t":4,"rt":$n[1].Array.type(System.String, 2),"sn":"grid"},{"a":1,"n":"seed","is":true,"t":4,"rt":$n[1].Int64,"sn":"seed"},{"a":1,"n":"varMats","is":true,"t":4,"rt":$n[2].Dictionary$2(System.String,UnityEngine.Material),"sn":"varMats","ro":true}]}; }, $n);
    /*CityBuilder end.*/

    /*CityBuilder+Result start.*/
    $m("CityBuilder.Result", function () { return {"td":CityBuilder,"att":1048578,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"all","t":4,"rt":$n[2].List$1(Eatable),"sn":"all","ro":true},{"a":2,"n":"kickCone","t":4,"rt":Eatable,"sn":"kickCone"},{"a":2,"n":"man","t":4,"rt":Eatable,"sn":"man"},{"a":2,"n":"totalValue","t":4,"rt":$n[1].Int32,"sn":"totalValue","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"tower","t":4,"rt":Eatable,"sn":"tower"}]}; }, $n);
    /*CityBuilder+Result end.*/

    /*CityBuilder+Kind start.*/
    $m("CityBuilder.Kind", function () { return {"td":CityBuilder,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":".ctor","t":1,"p":[$n[1].Single,$n[1].Single,$n[1].Int32],"pi":[{"n":"r","pt":$n[1].Single,"ps":0},{"n":"h","pt":$n[1].Single,"ps":1},{"n":"v","pt":$n[1].Int32,"ps":2}],"sn":"$ctor1"},{"a":2,"n":"h","t":4,"rt":$n[1].Single,"sn":"h","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"r","t":4,"rt":$n[1].Single,"sn":"r","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"v","t":4,"rt":$n[1].Int32,"sn":"v","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*CityBuilder+Kind end.*/

    /*CityBuilder+Fit start.*/
    $m("CityBuilder.Fit", function () { return {"td":CityBuilder,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Height","is":true,"t":4,"rt":CityBuilder.Fit,"sn":"Height","box":function ($v) { return Bridge.box($v, CityBuilder.Fit, System.Enum.toStringFn(CityBuilder.Fit));}},{"a":2,"n":"Length","is":true,"t":4,"rt":CityBuilder.Fit,"sn":"Length","box":function ($v) { return Bridge.box($v, CityBuilder.Fit, System.Enum.toStringFn(CityBuilder.Fit));}},{"a":2,"n":"Wide","is":true,"t":4,"rt":CityBuilder.Fit,"sn":"Wide","box":function ($v) { return Bridge.box($v, CityBuilder.Fit, System.Enum.toStringFn(CityBuilder.Fit));}}]}; }, $n);
    /*CityBuilder+Fit end.*/

    /*Eatable start.*/
    $m("Eatable", function () { return {"nested":[Eatable.State,Eatable.MoveType],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Animate","t":8,"pi":[{"n":"time","pt":$n[1].Single,"ps":0},{"n":"seed","pt":$n[1].Int32,"ps":1}],"sn":"Animate","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Int32]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":2,"n":"Move","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Move","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"XZ","t":16,"rt":$n[0].Vector2,"g":{"a":2,"n":"get_XZ","t":8,"rt":$n[0].Vector2,"fg":"XZ"},"fn":"XZ"},{"a":1,"n":"WrapAt","is":true,"t":4,"rt":$n[1].Single,"sn":"WrapAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"anim","t":4,"rt":$n[0].Animation,"sn":"anim"},{"a":1,"n":"animNow","t":4,"rt":$n[1].String,"sn":"animNow"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"arms","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"arms"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"clipFall","t":4,"rt":$n[1].String,"sn":"clipFall"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"clipIdle","t":4,"rt":$n[1].String,"sn":"clipIdle"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"clipRun","t":4,"rt":$n[1].String,"sn":"clipRun"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"clipStartle","t":4,"rt":$n[1].String,"sn":"clipStartle"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"clipWalk","t":4,"rt":$n[1].String,"sn":"clipWalk"},{"at":[new UnityEngine.TooltipAttribute("Cars: normal speed (they slow down behind others and at crossings).")],"a":2,"n":"cruise","t":4,"rt":$n[1].Single,"sn":"cruise","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"dir","t":4,"rt":$n[1].Single,"sn":"dir","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"fallCenter","t":4,"rt":$n[0].Vector3,"sn":"fallCenter"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"fallHalfW","t":4,"rt":$n[1].Single,"sn":"fallHalfW","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"fallShrink","t":4,"rt":$n[1].Single,"sn":"fallShrink","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"fallSpeed","t":4,"rt":$n[1].Single,"sn":"fallSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"fallT","t":4,"rt":$n[1].Single,"sn":"fallT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"fleeDir","t":4,"rt":$n[0].Vector2,"sn":"fleeDir"},{"a":2,"n":"h","t":4,"rt":$n[1].Single,"sn":"h","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Cars: normal speed (they slow down behind others and at crossings).")],"a":2,"n":"halfLen","t":4,"rt":$n[1].Single,"sn":"halfLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"heading","t":4,"rt":$n[1].Single,"sn":"heading","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"hipsY","t":4,"rt":$n[1].Single,"sn":"hipsY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"idleClipStart","t":4,"rt":$n[1].Single,"sn":"idleClipStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"isMan","t":4,"rt":$n[1].Boolean,"sn":"isMan","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("What it is")],"a":2,"n":"kind","t":4,"rt":$n[1].String,"sn":"kind"},{"a":2,"n":"laneAlongZ","t":4,"rt":$n[1].Boolean,"sn":"laneAlongZ","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"legs","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"legs"},{"at":[new UnityEngine.TooltipAttribute("True after it fell off the edge of the hole without falling in (now a normal physics object).")],"a":2,"n":"loose","t":4,"rt":$n[1].Boolean,"sn":"loose","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Movement")],"a":2,"n":"moveType","t":4,"rt":Eatable.MoveType,"sn":"moveType","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}},{"at":[new UnityEngine.TooltipAttribute("Scared of the hole: runs away, arms up.")],"a":2,"n":"panic","t":4,"rt":$n[1].Boolean,"sn":"panic","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"pull","t":4,"rt":$n[1].Single,"sn":"pull","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Footprint radius. The hole must be bigger than this to eat it.")],"a":2,"n":"r","t":4,"rt":$n[1].Single,"sn":"r","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"rigHips","t":4,"rt":$n[0].Transform,"sn":"rigHips"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"rigRoot","t":4,"rt":$n[0].Transform,"sn":"rigRoot"},{"a":2,"n":"ringCenter","t":4,"rt":$n[0].Vector2,"sn":"ringCenter"},{"a":2,"n":"ringHalf","t":4,"rt":$n[1].Single,"sn":"ringHalf","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"ringS","t":4,"rt":$n[1].Single,"sn":"ringS","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Tall buildings don't tumble: they sink straight down, shaking.")],"a":2,"n":"sinking","t":4,"rt":$n[1].Boolean,"sn":"sinking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"speed","t":4,"rt":$n[1].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"spin","t":4,"rt":$n[1].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"startle","t":4,"rt":$n[1].Single,"sn":"startle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"startleClipStart","t":4,"rt":$n[1].Single,"sn":"startleClipStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"startleFacesHole","t":4,"rt":$n[1].Boolean,"sn":"startleFacesHole","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Live state")],"a":2,"n":"state","t":4,"rt":Eatable.State,"sn":"state","box":function ($v) { return Bridge.box($v, Eatable.State, System.Enum.toStringFn(Eatable.State));}},{"a":2,"n":"straightDir","t":4,"rt":$n[0].Vector2,"sn":"straightDir"},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"tilt","t":4,"rt":$n[1].Single,"sn":"tilt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"tiltVel","t":4,"rt":$n[1].Single,"sn":"tiltVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"towardHole","t":4,"rt":$n[0].Vector2,"sn":"towardHole"},{"a":2,"n":"value","t":4,"rt":$n[1].Int32,"sn":"value","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"visual","t":4,"rt":$n[0].Transform,"sn":"visual"},{"a":2,"n":"walking","t":4,"rt":$n[1].Boolean,"sn":"walking","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"wob","t":4,"rt":$n[1].Single,"sn":"wob","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*Eatable end.*/

    /*Eatable+State start.*/
    $m("Eatable.State", function () { return {"td":Eatable,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Falling","is":true,"t":4,"rt":Eatable.State,"sn":"Falling","box":function ($v) { return Bridge.box($v, Eatable.State, System.Enum.toStringFn(Eatable.State));}},{"a":2,"n":"Gone","is":true,"t":4,"rt":Eatable.State,"sn":"Gone","box":function ($v) { return Bridge.box($v, Eatable.State, System.Enum.toStringFn(Eatable.State));}},{"a":2,"n":"Idle","is":true,"t":4,"rt":Eatable.State,"sn":"Idle","box":function ($v) { return Bridge.box($v, Eatable.State, System.Enum.toStringFn(Eatable.State));}}]}; }, $n);
    /*Eatable+State end.*/

    /*Eatable+MoveType start.*/
    $m("Eatable.MoveType", function () { return {"td":Eatable,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Flee","is":true,"t":4,"rt":Eatable.MoveType,"sn":"Flee","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}},{"a":2,"n":"Lane","is":true,"t":4,"rt":Eatable.MoveType,"sn":"Lane","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}},{"a":2,"n":"None","is":true,"t":4,"rt":Eatable.MoveType,"sn":"None","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}},{"a":2,"n":"Ring","is":true,"t":4,"rt":Eatable.MoveType,"sn":"Ring","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}},{"a":2,"n":"Straight","is":true,"t":4,"rt":Eatable.MoveType,"sn":"Straight","box":function ($v) { return Bridge.box($v, Eatable.MoveType, System.Enum.toStringFn(Eatable.MoveType));}}]}; }, $n);
    /*Eatable+MoveType end.*/

    /*Fx start.*/
    $m("Fx", function () { return {"nested":[Fx.Puff,Fx.Layer],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Create","is":true,"t":8,"pi":[{"n":"parent","pt":$n[0].Transform,"ps":0}],"sn":"Create","rt":Fx,"p":[$n[0].Transform]},{"a":1,"n":"Draw","t":8,"pi":[{"n":"l","pt":Fx.Layer,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1},{"n":"right","pt":$n[0].Vector3,"ps":2},{"n":"up","pt":$n[0].Vector3,"ps":3}],"sn":"Draw","rt":$n[1].Void,"p":[Fx.Layer,$n[1].Single,$n[0].Vector3,$n[0].Vector3]},{"a":2,"n":"Dust","t":8,"pi":[{"n":"center","pt":$n[0].Vector3,"ps":0},{"n":"radius","pt":$n[1].Single,"ps":1},{"n":"count","pt":$n[1].Int32,"ps":2}],"sn":"Dust","rt":$n[1].Void,"p":[$n[0].Vector3,$n[1].Single,$n[1].Int32]},{"a":1,"n":"Emit","t":8,"pi":[{"n":"l","pt":Fx.Layer,"ps":0},{"n":"pos","pt":$n[0].Vector3,"ps":1},{"n":"vel","pt":$n[0].Vector3,"ps":2},{"n":"size","pt":$n[1].Single,"ps":3},{"n":"life","pt":$n[1].Single,"ps":4},{"n":"col","pt":$n[0].Color,"ps":5}],"sn":"Emit","rt":$n[1].Void,"p":[Fx.Layer,$n[0].Vector3,$n[0].Vector3,$n[1].Single,$n[1].Single,$n[0].Color]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[1].Void},{"a":1,"n":"Make","t":8,"pi":[{"n":"name","pt":$n[1].String,"ps":0},{"n":"tex","pt":$n[0].Texture2D,"ps":1},{"n":"gravity","pt":$n[1].Single,"ps":2},{"n":"max","pt":$n[1].Int32,"ps":3}],"sn":"Make","rt":Fx.Layer,"p":[$n[1].String,$n[0].Texture2D,$n[1].Single,$n[1].Int32]},{"a":1,"n":"SoftDot","is":true,"t":8,"pi":[{"n":"s","pt":$n[1].Int32,"ps":0},{"n":"hardness","pt":$n[1].Single,"ps":1}],"sn":"SoftDot","rt":$n[0].Texture2D,"p":[$n[1].Int32,$n[1].Single]},{"a":2,"n":"SparkRing","t":8,"pi":[{"n":"center","pt":$n[0].Vector3,"ps":0},{"n":"radius","pt":$n[1].Single,"ps":1},{"n":"count","pt":$n[1].Int32,"ps":2}],"sn":"SparkRing","rt":$n[1].Void,"p":[$n[0].Vector3,$n[1].Single,$n[1].Int32]},{"a":2,"n":"Sparkle","t":8,"pi":[{"n":"center","pt":$n[0].Vector3,"ps":0},{"n":"count","pt":$n[1].Int32,"ps":1},{"n":"power","dv":1.0,"o":true,"pt":$n[1].Single,"ps":2}],"sn":"Sparkle","rt":$n[1].Void,"p":[$n[0].Vector3,$n[1].Int32,$n[1].Single]},{"a":1,"n":"SparkColors","is":true,"t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"SparkColors","ro":true},{"a":1,"n":"dust","t":4,"rt":Fx.Layer,"sn":"dust"},{"a":1,"n":"spark","t":4,"rt":Fx.Layer,"sn":"spark"}]}; }, $n);
    /*Fx end.*/

    /*Fx+Puff start.*/
    $m("Fx.Puff", function () { return {"td":Fx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[1].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"col","t":4,"rt":$n[0].Color,"sn":"col"},{"a":2,"n":"gravity","t":4,"rt":$n[1].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"life","t":4,"rt":$n[1].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[0].Vector3,"sn":"pos"},{"a":2,"n":"size","t":4,"rt":$n[1].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[0].Vector3,"sn":"vel"}]}; }, $n);
    /*Fx+Puff end.*/

    /*Fx+Layer start.*/
    $m("Fx.Layer", function () { return {"td":Fx,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"c","t":4,"rt":$n[2].List$1(UnityEngine.Color),"sn":"c","ro":true},{"a":2,"n":"gravity","t":4,"rt":$n[1].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"items","t":4,"rt":$n[2].List$1(Fx.Puff),"sn":"items","ro":true},{"a":2,"n":"max","t":4,"rt":$n[1].Int32,"sn":"max","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"mesh","t":4,"rt":$n[0].Mesh,"sn":"mesh"},{"a":2,"n":"tri","t":4,"rt":$n[2].List$1(System.Int32),"sn":"tri","ro":true},{"a":2,"n":"uv","t":4,"rt":$n[2].List$1(UnityEngine.Vector2),"sn":"uv","ro":true},{"a":2,"n":"v","t":4,"rt":$n[2].List$1(UnityEngine.Vector3),"sn":"v","ro":true}]}; }, $n);
    /*Fx+Layer end.*/

    /*GameUI start.*/
    $m("GameUI", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Anchor","is":true,"t":8,"pi":[{"n":"rt","pt":$n[0].RectTransform,"ps":0},{"n":"anchor","pt":$n[0].Vector2,"ps":1},{"n":"pos","pt":$n[0].Vector2,"ps":2},{"n":"size","pt":$n[0].Vector2,"ps":3},{"n":"pivot","dv":null,"o":true,"pt":$n[1].Nullable$1(UnityEngine.Vector2),"ps":4}],"sn":"Anchor","rt":$n[1].Void,"p":[$n[0].RectTransform,$n[0].Vector2,$n[0].Vector2,$n[0].Vector2,$n[1].Nullable$1(UnityEngine.Vector2)]},{"a":1,"n":"AnimateEnd","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"AnimateEnd","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Back","is":true,"t":8,"pi":[{"n":"k","pt":$n[1].Single,"ps":0}],"sn":"Back","rt":$n[1].Single,"p":[$n[1].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Big","t":8,"pi":[{"n":"text","pt":$n[1].String,"ps":0},{"n":"c","pt":$n[0].Color,"ps":1}],"sn":"Big","rt":$n[1].Void,"p":[$n[1].String,$n[0].Color]},{"a":1,"n":"Box","t":8,"pi":[{"n":"name","pt":$n[1].String,"ps":0},{"n":"parent","pt":$n[0].Transform,"ps":1},{"n":"c","pt":$n[0].Color,"ps":2}],"sn":"Box","rt":$n[0].RectTransform,"p":[$n[1].String,$n[0].Transform,$n[0].Color]},{"a":1,"n":"Build","t":8,"sn":"Build","rt":$n[1].Void},{"a":1,"n":"BuildRec","t":8,"sn":"BuildRec","rt":$n[1].Void},{"a":2,"n":"Create","is":true,"t":8,"sn":"Create","rt":GameUI},{"a":2,"n":"Exclaim","t":8,"pi":[{"n":"target","pt":$n[0].Transform,"ps":0},{"n":"delay","pt":$n[1].Single,"ps":1}],"sn":"Exclaim","rt":$n[1].Void,"p":[$n[0].Transform,$n[1].Single]},{"a":1,"n":"HeartSprite","is":true,"t":8,"sn":"HeartSprite","rt":$n[0].Sprite},{"a":1,"n":"HoleSprite","is":true,"t":8,"sn":"HoleSprite","rt":$n[0].Sprite},{"a":1,"n":"Label","is":true,"t":8,"pi":[{"n":"parent","pt":$n[0].Transform,"ps":0},{"n":"text","pt":$n[1].String,"ps":1},{"n":"size","pt":$n[1].Single,"ps":2},{"n":"c","pt":$n[0].Color,"ps":3}],"sn":"Label","rt":$n[3].TextMeshProUGUI,"p":[$n[0].Transform,$n[1].String,$n[1].Single,$n[0].Color]},{"a":1,"n":"Place","is":true,"t":8,"pi":[{"n":"rt","pt":$n[0].RectTransform,"ps":0},{"n":"p","pt":$n[0].Vector2,"ps":1}],"sn":"Place","rt":$n[1].Boolean,"p":[$n[0].RectTransform,$n[0].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Pop","t":8,"pi":[{"n":"text","pt":$n[1].String,"ps":0},{"n":"world","pt":$n[0].Vector3,"ps":1},{"n":"size","pt":$n[1].Single,"ps":2}],"sn":"Pop","rt":$n[1].Void,"p":[$n[1].String,$n[0].Vector3,$n[1].Single]},{"a":1,"n":"RoundSprite","is":true,"t":8,"sn":"RoundSprite","rt":$n[0].Sprite},{"a":2,"n":"SetBang","t":8,"pi":[{"n":"show","pt":$n[1].Boolean,"ps":0},{"n":"world","pt":$n[0].Vector3,"ps":1}],"sn":"SetBang","rt":$n[1].Void,"p":[$n[1].Boolean,$n[0].Vector3]},{"a":2,"n":"SetCaption","t":8,"pi":[{"n":"s","pt":$n[1].String,"ps":0}],"sn":"SetCaption","rt":$n[1].Void,"p":[$n[1].String]},{"a":2,"n":"SetFinger","t":8,"pi":[{"n":"alpha","pt":$n[1].Single,"ps":0},{"n":"screen01","pt":$n[0].Vector2,"ps":1},{"n":"pressed","pt":$n[1].Boolean,"ps":2}],"sn":"SetFinger","rt":$n[1].Void,"p":[$n[1].Single,$n[0].Vector2,$n[1].Boolean]},{"a":2,"n":"SetLevel","t":8,"pi":[{"n":"show","pt":$n[1].Boolean,"ps":0},{"n":"world","pt":$n[0].Vector3,"ps":1},{"n":"level","pt":$n[1].Int32,"ps":2}],"sn":"SetLevel","rt":$n[1].Void,"p":[$n[1].Boolean,$n[0].Vector3,$n[1].Int32]},{"a":2,"n":"SetProgress","t":8,"pi":[{"n":"pct01","pt":$n[1].Single,"ps":0},{"n":"show","pt":$n[1].Boolean,"ps":1},{"n":"timer","pt":$n[1].Int32,"ps":2}],"sn":"SetProgress","rt":$n[1].Void,"p":[$n[1].Single,$n[1].Boolean,$n[1].Int32]},{"a":2,"n":"SetRec","t":8,"pi":[{"n":"show","pt":$n[1].Boolean,"ps":0},{"n":"time","pt":$n[1].Single,"ps":1},{"n":"hearting","pt":$n[1].Boolean,"ps":2}],"sn":"SetRec","rt":$n[1].Void,"p":[$n[1].Boolean,$n[1].Single,$n[1].Boolean]},{"a":2,"n":"SetTarget","t":8,"pi":[{"n":"show","pt":$n[1].Boolean,"ps":0},{"n":"world","pt":$n[0].Vector3,"ps":1},{"n":"label","pt":$n[1].String,"ps":2}],"sn":"SetTarget","rt":$n[1].Void,"p":[$n[1].Boolean,$n[0].Vector3,$n[1].String]},{"a":1,"n":"Shadow","is":true,"t":8,"pi":[{"n":"t","pt":$n[3].TextMeshProUGUI,"ps":0}],"sn":"Shadow","rt":$n[1].Void,"p":[$n[3].TextMeshProUGUI]},{"a":2,"n":"ShowEnd","t":8,"pi":[{"n":"title","pt":$n[1].String,"ps":0},{"n":"sub","pt":$n[1].String,"ps":1},{"n":"button","pt":$n[1].String,"ps":2}],"sn":"ShowEnd","rt":$n[1].Void,"p":[$n[1].String,$n[1].String,$n[1].String]},{"a":1,"n":"ToCanvas","t":8,"pi":[{"n":"world","pt":$n[0].Vector3,"ps":0},{"n":"p","out":true,"pt":$n[0].Vector2,"ps":1}],"sn":"ToCanvas","rt":$n[1].Boolean,"p":[$n[0].Vector3,$n[0].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"TriangleSprite","is":true,"t":8,"sn":"TriangleSprite","rt":$n[0].Sprite},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"GameFont","is":true,"t":16,"rt":$n[3].TMP_FontAsset,"g":{"a":1,"n":"get_GameFont","t":8,"rt":$n[3].TMP_FontAsset,"fg":"GameFont","is":true},"fn":"GameFont"},{"a":2,"n":"Size","t":16,"rt":$n[0].Vector2,"g":{"a":2,"n":"get_Size","t":8,"rt":$n[0].Vector2,"fg":"Size"},"fn":"Size"},{"a":2,"n":"Ink","is":true,"t":4,"rt":$n[0].Color,"sn":"Ink","ro":true},{"a":2,"n":"OnEndButton","t":4,"rt":Function,"sn":"OnEndButton"},{"a":2,"n":"OnReplay","t":4,"rt":Function,"sn":"OnReplay"},{"a":2,"n":"Pink","is":true,"t":4,"rt":$n[0].Color,"sn":"Pink","ro":true},{"a":2,"n":"ReplayButton","t":4,"rt":$n[0].RectTransform,"sn":"ReplayButton"},{"a":1,"n":"bang","t":4,"rt":$n[0].RectTransform,"sn":"bang"},{"a":1,"n":"barFill","t":4,"rt":$n[0].RectTransform,"sn":"barFill"},{"a":1,"n":"barGroup","t":4,"rt":$n[0].CanvasGroup,"sn":"barGroup"},{"a":1,"n":"barPunch","t":4,"rt":$n[1].Single,"sn":"barPunch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"barRoot","t":4,"rt":$n[0].RectTransform,"sn":"barRoot"},{"a":1,"n":"barText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"barText"},{"a":1,"n":"big","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"big"},{"a":1,"n":"bigLife","t":4,"rt":$n[1].Single,"sn":"bigLife","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"canvasRect","t":4,"rt":$n[0].RectTransform,"sn":"canvasRect"},{"a":1,"n":"capPunch","t":4,"rt":$n[1].Single,"sn":"capPunch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"captionBox","t":4,"rt":$n[0].RectTransform,"sn":"captionBox"},{"a":1,"n":"captionGroup","t":4,"rt":$n[0].CanvasGroup,"sn":"captionGroup"},{"a":1,"n":"captionText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"captionText"},{"a":1,"n":"endBg","t":4,"rt":$n[4].Image,"sn":"endBg"},{"a":1,"n":"endBtn","t":4,"rt":$n[0].RectTransform,"sn":"endBtn"},{"a":1,"n":"endButtonText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"endButtonText"},{"a":1,"n":"endDisc","t":4,"rt":$n[0].RectTransform,"sn":"endDisc"},{"a":1,"n":"endFinger","t":4,"rt":$n[0].RectTransform,"sn":"endFinger"},{"a":1,"n":"endIcon","t":4,"rt":$n[0].RectTransform,"sn":"endIcon"},{"a":1,"n":"endLogo","t":4,"rt":$n[0].RectTransform,"sn":"endLogo"},{"a":1,"n":"endLogoOnly","t":4,"rt":$n[1].Boolean,"sn":"endLogoOnly","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"endPanel","t":4,"rt":$n[0].RectTransform,"sn":"endPanel"},{"a":1,"n":"endSub","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"endSub"},{"a":1,"n":"endSubRt","t":4,"rt":$n[0].RectTransform,"sn":"endSubRt"},{"a":1,"n":"endT","t":4,"rt":$n[1].Single,"sn":"endT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"endTitle","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"endTitle"},{"a":1,"n":"endTitleRt","t":4,"rt":$n[0].RectTransform,"sn":"endTitleRt"},{"a":1,"n":"exclaims","t":4,"rt":$n[2].List$1(System.ValueTuple$5(UnityEngine.Transform,UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single,System.Single)),"sn":"exclaims","ro":true},{"a":1,"n":"finger","t":4,"rt":$n[0].RectTransform,"sn":"finger"},{"a":1,"n":"font","is":true,"t":4,"rt":$n[3].TMP_FontAsset,"sn":"font"},{"a":1,"n":"heart","t":4,"rt":$n[0].Sprite,"sn":"heart"},{"a":1,"n":"heartT","t":4,"rt":$n[1].Single,"sn":"heartT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"hearts","t":4,"rt":$n[2].List$1(System.ValueTuple$4(UnityEngine.RectTransform,UnityEngine.UI.Image,System.Single,System.Single)),"sn":"hearts","ro":true},{"a":1,"n":"lastCap","t":4,"rt":$n[1].String,"sn":"lastCap"},{"a":1,"n":"lastLvl","t":4,"rt":$n[1].Int32,"sn":"lastLvl","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"lastPct","t":4,"rt":$n[1].Single,"sn":"lastPct","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"likes","t":4,"rt":$n[1].Single,"sn":"likes","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lvlBox","t":4,"rt":$n[0].RectTransform,"sn":"lvlBox"},{"a":1,"n":"lvlPunch","t":4,"rt":$n[1].Single,"sn":"lvlPunch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lvlText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"lvlText"},{"a":1,"n":"mark","t":4,"rt":$n[0].RectTransform,"sn":"mark"},{"a":1,"n":"markT","t":4,"rt":$n[1].Single,"sn":"markT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"markText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"markText"},{"a":1,"n":"pops","t":4,"rt":$n[2].List$1(System.ValueTuple$3(UnityEngine.RectTransform,TMPro.TextMeshProUGUI,System.Single)),"sn":"pops","ro":true},{"a":1,"n":"rec","t":4,"rt":$n[0].RectTransform,"sn":"rec"},{"a":1,"n":"recDot","t":4,"rt":$n[4].Image,"sn":"recDot"},{"a":1,"n":"recGroup","t":4,"rt":$n[0].CanvasGroup,"sn":"recGroup"},{"a":1,"n":"recHeart","t":4,"rt":$n[0].RectTransform,"sn":"recHeart"},{"a":1,"n":"recLikes","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"recLikes"},{"a":1,"n":"recTime","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"recTime"},{"a":1,"n":"round","t":4,"rt":$n[0].Sprite,"sn":"round"},{"a":1,"n":"timerText","t":4,"rt":$n[3].TextMeshProUGUI,"sn":"timerText"}]}; }, $n);
    /*GameUI end.*/

    /*HHGame start.*/
    $m("HHGame", function () { return {"nested":[HHGame.Mode,HHGame.Phase],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Bot","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Bot","rt":$n[0].Vector2,"p":[$n[1].Single]},{"a":1,"n":"Caption","t":8,"sn":"Caption","rt":$n[1].String},{"a":1,"n":"Capture","t":8,"pi":[{"n":"e","pt":Eatable,"ps":0}],"sn":"Capture","rt":$n[1].Void,"p":[Eatable]},{"a":1,"n":"ChaseBot","t":8,"pi":[{"n":"man","pt":Eatable,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"ChaseBot","rt":$n[0].Vector2,"p":[Eatable,$n[1].Single]},{"a":1,"n":"ChaseIntro","t":8,"pi":[{"n":"man","pt":Eatable,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"ChaseIntro","rt":$n[1].Void,"p":[Eatable,$n[1].Single]},{"a":1,"n":"Cta","t":8,"sn":"Cta","rt":$n[1].Void},{"a":1,"n":"Eat","t":8,"pi":[{"n":"e","pt":Eatable,"ps":0}],"sn":"Eat","rt":$n[1].Void,"p":[Eatable]},{"a":1,"n":"Finish","t":8,"pi":[{"n":"how","pt":$n[1].String,"ps":0}],"sn":"Finish","rt":$n[1].Void,"p":[$n[1].String]},{"a":1,"n":"Lin","is":true,"t":8,"pi":[{"n":"c","pt":$n[0].Color,"ps":0}],"sn":"Lin","rt":$n[0].Color,"p":[$n[0].Color]},{"a":1,"n":"MakeSounds","t":8,"sn":"MakeSounds","rt":$n[1].Void},{"a":1,"n":"ManSafe","t":8,"sn":"ManSafe","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"MoveHole","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"MoveHole","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"OverReplay","t":8,"sn":"OverReplay","rt":$n[1].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Play","t":8,"pi":[{"n":"c","pt":$n[0].AudioClip,"ps":0},{"n":"vol","pt":$n[1].Single,"ps":1},{"n":"pitch","pt":$n[1].Single,"ps":2}],"sn":"Play","rt":$n[1].Void,"p":[$n[0].AudioClip,$n[1].Single,$n[1].Single]},{"a":1,"n":"ReadInput","t":8,"sn":"ReadInput","rt":$n[0].Vector2},{"a":1,"n":"Replay","t":8,"sn":"Replay","rt":$n[1].Void},{"a":1,"n":"Runner","t":8,"pi":[{"n":"man","pt":Eatable,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"Runner","rt":$n[1].Void,"p":[Eatable,$n[1].Single]},{"a":1,"n":"Scare","t":8,"pi":[{"n":"e","pt":Eatable,"ps":0},{"n":"from","pt":$n[0].Vector2,"ps":1},{"n":"delay","pt":$n[1].Single,"ps":2}],"sn":"Scare","rt":$n[1].Void,"p":[Eatable,$n[0].Vector2,$n[1].Single]},{"a":1,"n":"SetSsao","t":8,"pi":[{"n":"on","pt":$n[1].Boolean,"ps":0}],"sn":"SetSsao","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":1,"n":"SetupLook","t":8,"sn":"SetupLook","rt":$n[1].Void},{"a":1,"n":"ShowEnd","t":8,"sn":"ShowEnd","rt":$n[1].Void},{"a":1,"n":"Snd","is":true,"t":8,"pi":[{"n":"n","pt":$n[1].String,"ps":0}],"sn":"Snd","rt":$n[0].AudioClip,"p":[$n[1].String]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[1].Void},{"a":1,"n":"Steer","t":8,"pi":[{"n":"to","pt":$n[0].Vector2,"ps":0},{"n":"dt","pt":$n[1].Single,"ps":1}],"sn":"Steer","rt":$n[0].Vector2,"p":[$n[0].Vector2,$n[1].Single]},{"a":1,"n":"Swallow","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Swallow","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Traffic","t":8,"pi":[{"n":"dt","pt":$n[1].Single,"ps":0}],"sn":"Traffic","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[1].Void},{"a":1,"n":"UpdateCamera","t":8,"pi":[{"n":"rdt","pt":$n[1].Single,"ps":0}],"sn":"UpdateCamera","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"UpdateFocus","t":8,"pi":[{"n":"rdt","pt":$n[1].Single,"ps":0}],"sn":"UpdateFocus","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"UpdateUI","t":8,"pi":[{"n":"rdt","pt":$n[1].Single,"ps":0}],"sn":"UpdateUI","rt":$n[1].Void,"p":[$n[1].Single]},{"a":1,"n":"CamDown","t":16,"rt":$n[0].Vector3,"g":{"a":1,"n":"get_CamDown","t":8,"rt":$n[0].Vector3,"fg":"CamDown"},"fn":"CamDown"},{"a":1,"n":"CamRight","t":16,"rt":$n[0].Vector3,"g":{"a":1,"n":"get_CamRight","t":8,"rt":$n[0].Vector3,"fg":"CamRight"},"fn":"CamRight"},{"a":2,"n":"RealDt","is":true,"t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_RealDt","t":8,"rt":$n[1].Single,"fg":"RealDt","is":true,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":1,"n":"set_RealDt","t":8,"p":[$n[1].Single],"rt":$n[1].Void,"fs":"RealDt","is":true},"fn":"RealDt"},{"a":2,"n":"RealTime","is":true,"t":16,"rt":$n[1].Single,"g":{"a":2,"n":"get_RealTime","t":8,"rt":$n[1].Single,"fg":"RealTime","is":true,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":1,"n":"set_RealTime","t":8,"p":[$n[1].Single],"rt":$n[1].Void,"fs":"RealTime","is":true},"fn":"RealTime"},{"a":2,"n":"AdFinished","is":true,"t":4,"rt":Function,"sn":"AdFinished"},{"a":2,"n":"HookKey","is":true,"t":4,"rt":$n[1].String,"sn":"HookKey"},{"a":2,"n":"ModeKey","is":true,"t":4,"rt":$n[1].String,"sn":"ModeKey"},{"a":2,"n":"NoUiKey","is":true,"t":4,"rt":$n[1].String,"sn":"NoUiKey"},{"a":1,"n":"Route","is":true,"t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"Route","ro":true},{"a":1,"n":"adDone","t":4,"rt":$n[1].Boolean,"sn":"adDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"blip","t":4,"rt":$n[0].AudioClip,"sn":"blip"},{"a":1,"n":"boom","t":4,"rt":$n[0].AudioClip,"sn":"boom"},{"a":1,"n":"botT","t":4,"rt":$n[1].Single,"sn":"botT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"cam","t":4,"rt":$n[0].Camera,"sn":"cam"},{"a":1,"n":"camLook","t":4,"rt":$n[0].Vector3,"sn":"camLook"},{"a":1,"n":"camPos","t":4,"rt":$n[0].Vector3,"sn":"camPos"},{"a":1,"n":"camStarted","t":4,"rt":$n[1].Boolean,"sn":"camStarted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"cap","t":4,"rt":$n[1].Single,"sn":"cap","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"chase","t":4,"rt":$n[1].Int32,"sn":"chase","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"chaseHook","t":4,"rt":$n[1].Boolean,"sn":"chaseHook","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"city","t":4,"rt":CityBuilder.Result,"sn":"city"},{"a":1,"n":"combo","t":4,"rt":$n[1].Int32,"sn":"combo","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"danceHook","t":4,"rt":$n[1].Boolean,"sn":"danceHook","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"ding","t":4,"rt":$n[0].AudioClip,"sn":"ding"},{"a":1,"n":"dragStart","t":4,"rt":$n[1].Nullable$1(UnityEngine.Vector2),"sn":"dragStart"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eaten","t":4,"rt":$n[1].Single,"sn":"eaten","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("The hole must be this much bigger than a thing to eat it (0.92 = thing must be < 92% of the hole).")],"a":2,"n":"edge","t":4,"rt":$n[1].Single,"sn":"edge","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"endShown","t":4,"rt":$n[1].Boolean,"sn":"endShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"endT","t":4,"rt":$n[1].Single,"sn":"endT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ended","t":4,"rt":$n[1].String,"sn":"ended"},{"a":1,"n":"fingerPos","t":4,"rt":$n[0].Vector2,"sn":"fingerPos"},{"a":1,"n":"fovKick","t":4,"rt":$n[1].Single,"sn":"fovKick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"fx","t":4,"rt":Fx,"sn":"fx"},{"a":1,"n":"growled","t":4,"rt":$n[1].Boolean,"sn":"growled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("How fast the hole grows when it eats (bigger = faster).")],"a":2,"n":"growth","t":4,"rt":$n[1].Single,"sn":"growth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"gulp","t":4,"rt":$n[0].AudioClip,"sn":"gulp"},{"a":1,"n":"hole","t":4,"rt":Hole,"sn":"hole"},{"a":1,"n":"idleT","t":4,"rt":$n[1].Single,"sn":"idleT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"introLook","t":4,"rt":$n[0].Vector3,"sn":"introLook"},{"a":1,"n":"introPos","t":4,"rt":$n[0].Vector3,"sn":"introPos"},{"a":1,"n":"kickFrom","t":4,"rt":$n[0].Vector3,"sn":"kickFrom"},{"a":1,"n":"kickT","t":4,"rt":$n[1].Single,"sn":"kickT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kicked","t":4,"rt":$n[1].Boolean,"sn":"kicked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"lastCta","t":4,"rt":$n[1].Single,"sn":"lastCta","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastEat","t":4,"rt":$n[1].Single,"sn":"lastEat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"level","t":4,"rt":$n[1].Int32,"sn":"level","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"manStage","t":4,"rt":$n[1].Int32,"sn":"manStage","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.HeaderAttribute("Live (read only)")],"a":2,"n":"mode","t":4,"rt":HHGame.Mode,"sn":"mode","box":function ($v) { return Bridge.box($v, HHGame.Mode, System.Enum.toStringFn(HHGame.Mode));}},{"a":1,"n":"music","t":4,"rt":$n[0].AudioSource,"sn":"music"},{"a":1,"n":"mv","t":4,"rt":$n[0].Vector2,"sn":"mv"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"phase","t":4,"rt":HHGame.Phase,"sn":"phase","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}},{"a":2,"n":"playSeconds","t":4,"rt":$n[1].Single,"sn":"playSeconds","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"plop","t":4,"rt":$n[0].AudioClip,"sn":"plop"},{"a":1,"n":"pt","t":4,"rt":$n[1].Single,"sn":"pt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"replaying","t":4,"rt":$n[1].Boolean,"sn":"replaying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"routeI","t":4,"rt":$n[1].Int32,"sn":"routeI","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"runHook","t":4,"rt":$n[1].Boolean,"sn":"runHook","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"runSpeed","t":4,"rt":$n[1].Single,"sn":"runSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"scream","t":4,"rt":$n[0].AudioClip,"sn":"scream"},{"a":1,"n":"shake","t":4,"rt":$n[1].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shout","t":4,"rt":$n[0].AudioClip,"sn":"shout"},{"a":1,"n":"shouted","t":4,"rt":$n[1].Boolean,"sn":"shouted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Feel")],"a":2,"n":"slowMoScale","t":4,"rt":$n[1].Single,"sn":"slowMoScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"slowT","t":4,"rt":$n[1].Single,"sn":"slowT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Growth")],"a":2,"n":"startRadius","t":4,"rt":$n[1].Single,"sn":"startRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"stuckT","t":4,"rt":$n[1].Single,"sn":"stuckT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"t","t":4,"rt":$n[1].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"target","t":4,"rt":Eatable,"sn":"target"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"total","t":4,"rt":$n[1].Single,"sn":"total","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"touched","t":4,"rt":$n[1].Boolean,"sn":"touched","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"towerK","t":4,"rt":$n[1].Single,"sn":"towerK","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ui","t":4,"rt":GameUI,"sn":"ui"},{"a":1,"n":"voice","t":4,"rt":$n[1].Int32,"sn":"voice","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"voices","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"voices"},{"a":1,"n":"whoosh","t":4,"rt":$n[0].AudioClip,"sn":"whoosh"},{"a":1,"n":"yelp","t":4,"rt":$n[0].AudioClip,"sn":"yelp"},{"a":1,"backing":true,"n":"<RealDt>k__BackingField","is":true,"t":4,"rt":$n[1].Single,"sn":"RealDt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<RealTime>k__BackingField","is":true,"t":4,"rt":$n[1].Single,"sn":"RealTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*HHGame end.*/

    /*HHGame+Mode start.*/
    $m("HHGame.Mode", function () { return {"td":HHGame,"att":258,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AdFail","is":true,"t":4,"rt":HHGame.Mode,"sn":"AdFail","box":function ($v) { return Bridge.box($v, HHGame.Mode, System.Enum.toStringFn(HHGame.Mode));}},{"a":2,"n":"AdWin","is":true,"t":4,"rt":HHGame.Mode,"sn":"AdWin","box":function ($v) { return Bridge.box($v, HHGame.Mode, System.Enum.toStringFn(HHGame.Mode));}},{"a":2,"n":"Play","is":true,"t":4,"rt":HHGame.Mode,"sn":"Play","box":function ($v) { return Bridge.box($v, HHGame.Mode, System.Enum.toStringFn(HHGame.Mode));}}]}; }, $n);
    /*HHGame+Mode end.*/

    /*HHGame+Phase start.*/
    $m("HHGame.Phase", function () { return {"td":HHGame,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Eat","is":true,"t":4,"rt":HHGame.Phase,"sn":"Eat","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}},{"a":2,"n":"End","is":true,"t":4,"rt":HHGame.Phase,"sn":"End","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}},{"a":2,"n":"Intro","is":true,"t":4,"rt":HHGame.Phase,"sn":"Intro","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}},{"a":2,"n":"Play","is":true,"t":4,"rt":HHGame.Phase,"sn":"Play","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}},{"a":2,"n":"Reveal","is":true,"t":4,"rt":HHGame.Phase,"sn":"Reveal","box":function ($v) { return Bridge.box($v, HHGame.Phase, System.Enum.toStringFn(HHGame.Phase));}}]}; }, $n);
    /*HHGame+Phase end.*/

    /*Hole start.*/
    $m("Hole", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Build","t":8,"sn":"Build","rt":$n[1].Void},{"a":2,"n":"Create","is":true,"t":8,"pi":[{"n":"parent","pt":$n[0].Transform,"ps":0}],"sn":"Create","rt":Hole,"p":[$n[0].Transform]},{"a":2,"n":"Gulp","t":8,"pi":[{"n":"s","pt":$n[1].Single,"ps":0}],"sn":"Gulp","rt":$n[1].Void,"p":[$n[1].Single]},{"a":2,"n":"Place","t":8,"sn":"Place","rt":$n[1].Void},{"a":2,"n":"SetVisible","t":8,"pi":[{"n":"v","pt":$n[1].Boolean,"ps":0}],"sn":"SetVisible","rt":$n[1].Void,"p":[$n[1].Boolean]},{"a":2,"n":"Shockwave","t":8,"sn":"Shockwave","rt":$n[1].Void},{"a":2,"n":"Teleport","t":8,"pi":[{"n":"p","pt":$n[0].Vector3,"ps":0}],"sn":"Teleport","rt":$n[1].Void,"p":[$n[0].Vector3]},{"a":1,"n":"Depth","is":true,"t":4,"rt":$n[1].Single,"sn":"Depth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Current radius (smoothly follows TargetRadius).")],"a":2,"n":"R","t":4,"rt":$n[1].Single,"sn":"R","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"TargetRadius","t":4,"rt":$n[1].Single,"sn":"TargetRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bottomMat","t":4,"rt":$n[0].Material,"sn":"bottomMat"},{"a":1,"n":"glowMat","t":4,"rt":$n[0].Material,"sn":"glowMat"},{"a":1,"n":"inside","t":4,"rt":$n[0].Material,"sn":"inside"},{"a":1,"n":"look","t":4,"rt":$n[0].Transform,"sn":"look"},{"at":[new UnityEngine.TooltipAttribute("Where the hole is. The game changes this; Place() moves it there.")],"a":2,"n":"pos","t":4,"rt":$n[0].Vector3,"sn":"pos"},{"a":1,"n":"punch","t":4,"rt":$n[1].Single,"sn":"punch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"rimMat","t":4,"rt":$n[0].Material,"sn":"rimMat"},{"a":1,"n":"spinPhase","t":4,"rt":$n[1].Single,"sn":"spinPhase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"wave","t":4,"rt":$n[0].Transform,"sn":"wave"},{"a":1,"n":"waveMat","t":4,"rt":$n[0].Material,"sn":"waveMat"},{"a":1,"n":"waveT","t":4,"rt":$n[1].Single,"sn":"waveT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*Hole end.*/

    /*MeshKit start.*/
    $m("MeshKit", function () { return {"nested":[MeshKit.Builder],"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Ball","is":true,"t":8,"pi":[{"n":"p","pt":$n[0].Transform,"ps":0},{"n":"r","pt":$n[1].Single,"ps":1},{"n":"m","pt":$n[0].Material,"ps":2},{"n":"x","dv":0.0,"o":true,"pt":$n[1].Single,"ps":3},{"n":"y","dv":0.0,"o":true,"pt":$n[1].Single,"ps":4},{"n":"z","dv":0.0,"o":true,"pt":$n[1].Single,"ps":5},{"n":"detail","dv":1,"o":true,"pt":$n[1].Int32,"ps":6}],"sn":"Ball","rt":$n[0].Transform,"p":[$n[0].Transform,$n[1].Single,$n[0].Material,$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Int32]},{"a":2,"n":"Box","is":true,"t":8,"pi":[{"n":"p","pt":$n[0].Transform,"ps":0},{"n":"w","pt":$n[1].Single,"ps":1},{"n":"h","pt":$n[1].Single,"ps":2},{"n":"d","pt":$n[1].Single,"ps":3},{"n":"m","pt":$n[0].Material,"ps":4},{"n":"x","dv":0.0,"o":true,"pt":$n[1].Single,"ps":5},{"n":"y","dv":0.0,"o":true,"pt":$n[1].Single,"ps":6},{"n":"z","dv":0.0,"o":true,"pt":$n[1].Single,"ps":7}],"sn":"Box","rt":$n[0].Transform,"p":[$n[0].Transform,$n[1].Single,$n[1].Single,$n[1].Single,$n[0].Material,$n[1].Single,$n[1].Single,$n[1].Single]},{"a":2,"n":"Cyl","is":true,"t":8,"pi":[{"n":"p","pt":$n[0].Transform,"ps":0},{"n":"rt","pt":$n[1].Single,"ps":1},{"n":"rb","pt":$n[1].Single,"ps":2},{"n":"h","pt":$n[1].Single,"ps":3},{"n":"m","pt":$n[0].Material,"ps":4},{"n":"x","dv":0.0,"o":true,"pt":$n[1].Single,"ps":5},{"n":"y","dv":0.0,"o":true,"pt":$n[1].Single,"ps":6},{"n":"z","dv":0.0,"o":true,"pt":$n[1].Single,"ps":7},{"n":"seg","dv":12,"o":true,"pt":$n[1].Int32,"ps":8}],"sn":"Cyl","rt":$n[0].Transform,"p":[$n[0].Transform,$n[1].Single,$n[1].Single,$n[1].Single,$n[0].Material,$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Int32]},{"a":2,"n":"Disc","is":true,"t":8,"pi":[{"n":"seg","dv":64,"o":true,"pt":$n[1].Int32,"ps":0}],"sn":"Disc","rt":$n[0].Mesh,"p":[$n[1].Int32]},{"a":2,"n":"Emissive","is":true,"t":8,"pi":[{"n":"hex","pt":$n[1].String,"ps":0},{"n":"glowHex","pt":$n[1].String,"ps":1},{"n":"power","dv":1.5,"o":true,"pt":$n[1].Single,"ps":2}],"sn":"Emissive","rt":$n[0].Material,"p":[$n[1].String,$n[1].String,$n[1].Single]},{"a":2,"n":"Frustum","is":true,"t":8,"pi":[{"n":"rt","pt":$n[1].Single,"ps":0},{"n":"rb","pt":$n[1].Single,"ps":1},{"n":"h","pt":$n[1].Single,"ps":2},{"n":"seg","pt":$n[1].Int32,"ps":3}],"sn":"Frustum","rt":$n[0].Mesh,"p":[$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Int32]},{"a":2,"n":"Hex","is":true,"t":8,"pi":[{"n":"h","pt":$n[1].String,"ps":0}],"sn":"Hex","rt":$n[0].Color,"p":[$n[1].String]},{"a":2,"n":"Ico","is":true,"t":8,"pi":[{"n":"detail","pt":$n[1].Int32,"ps":0}],"sn":"Ico","rt":$n[0].Mesh,"p":[$n[1].Int32]},{"a":2,"n":"Mat","is":true,"t":8,"pi":[{"n":"hex","pt":$n[1].String,"ps":0},{"n":"smooth","dv":0.25,"o":true,"pt":$n[1].Single,"ps":1}],"sn":"Mat","rt":$n[0].Material,"p":[$n[1].String,$n[1].Single]},{"a":2,"n":"Mat","is":true,"t":8,"pi":[{"n":"c","pt":$n[0].Color,"ps":0},{"n":"smooth","dv":0.25,"o":true,"pt":$n[1].Single,"ps":1}],"sn":"Mat$1","rt":$n[0].Material,"p":[$n[0].Color,$n[1].Single]},{"a":2,"n":"Part","is":true,"t":8,"pi":[{"n":"mesh","pt":$n[0].Mesh,"ps":0},{"n":"parent","pt":$n[0].Transform,"ps":1},{"n":"pos","pt":$n[0].Vector3,"ps":2},{"n":"scale","pt":$n[0].Vector3,"ps":3},{"n":"mat","pt":$n[0].Material,"ps":4},{"n":"euler","dv":null,"o":true,"pt":$n[0].Vector3,"ps":5}],"sn":"Part","rt":$n[0].Transform,"p":[$n[0].Mesh,$n[0].Transform,$n[0].Vector3,$n[0].Vector3,$n[0].Material,$n[0].Vector3]},{"a":2,"n":"Quad","is":true,"t":8,"pi":[{"n":"half","pt":$n[1].Single,"ps":0}],"sn":"Quad","rt":$n[0].Mesh,"p":[$n[1].Single]},{"a":2,"n":"Ring","is":true,"t":8,"pi":[{"n":"r0","pt":$n[1].Single,"ps":0},{"n":"r1","pt":$n[1].Single,"ps":1},{"n":"a0","pt":$n[1].Single,"ps":2},{"n":"a1","pt":$n[1].Single,"ps":3},{"n":"seg","dv":96,"o":true,"pt":$n[1].Int32,"ps":4}],"sn":"Ring","rt":$n[0].Mesh,"p":[$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Single,$n[1].Int32]},{"a":2,"n":"TexMat","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Texture2D,"ps":0},{"n":"tiling","pt":$n[0].Vector2,"ps":1},{"n":"smooth","dv":0.45,"o":true,"pt":$n[1].Single,"ps":2}],"sn":"TexMat","rt":$n[0].Material,"p":[$n[0].Texture2D,$n[0].Vector2,$n[1].Single]},{"a":2,"n":"Toon","is":true,"t":8,"pi":[{"n":"orig","pt":$n[0].Material,"ps":0},{"n":"shine","dv":0.08,"o":true,"pt":$n[1].Single,"ps":1},{"n":"rim","dv":0.55,"o":true,"pt":$n[1].Single,"ps":2}],"sn":"Toon","rt":$n[0].Material,"p":[$n[0].Material,$n[1].Single,$n[1].Single]},{"a":2,"n":"ToonDefaults","is":true,"t":8,"pi":[{"n":"m","pt":$n[0].Material,"ps":0}],"sn":"ToonDefaults","rt":$n[0].Material,"p":[$n[0].Material]},{"a":2,"n":"Tube","is":true,"t":8,"pi":[{"n":"seg","dv":64,"o":true,"pt":$n[1].Int32,"ps":0}],"sn":"Tube","rt":$n[0].Mesh,"p":[$n[1].Int32]},{"a":2,"n":"Cube","is":true,"t":16,"rt":$n[0].Mesh,"g":{"a":2,"n":"get_Cube","t":8,"rt":$n[0].Mesh,"fg":"Cube","is":true},"fn":"Cube"},{"a":1,"n":"cube","is":true,"t":4,"rt":$n[0].Mesh,"sn":"cube"},{"a":1,"n":"lit","is":true,"t":4,"rt":$n[0].Shader,"sn":"lit"},{"a":1,"n":"mats","is":true,"t":4,"rt":$n[2].Dictionary$2(System.String,UnityEngine.Material),"sn":"mats","ro":true},{"a":1,"n":"meshes","is":true,"t":4,"rt":$n[2].Dictionary$2(System.String,UnityEngine.Mesh),"sn":"meshes","ro":true}]}; }, $n);
    /*MeshKit end.*/

    /*MeshKit+Builder start.*/
    $m("MeshKit.Builder", function () { return {"td":MeshKit,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Build","t":8,"pi":[{"n":"name","pt":$n[1].String,"ps":0}],"sn":"Build","rt":$n[0].Mesh,"p":[$n[1].String]},{"a":2,"n":"Tri","t":8,"pi":[{"n":"a","pt":$n[0].Vector3,"ps":0},{"n":"b","pt":$n[0].Vector3,"ps":1},{"n":"d","pt":$n[0].Vector3,"ps":2},{"n":"inside","pt":$n[0].Vector3,"ps":3}],"sn":"Tri","rt":$n[1].Void,"p":[$n[0].Vector3,$n[0].Vector3,$n[0].Vector3,$n[0].Vector3]},{"a":2,"n":"c","t":4,"rt":$n[2].List$1(UnityEngine.Color),"sn":"c","ro":true},{"a":2,"n":"n","t":4,"rt":$n[2].List$1(UnityEngine.Vector3),"sn":"n","ro":true},{"a":2,"n":"t","t":4,"rt":$n[2].List$1(System.Int32),"sn":"t","ro":true},{"a":2,"n":"v","t":4,"rt":$n[2].List$1(UnityEngine.Vector3),"sn":"v","ro":true}]}; }, $n);
    /*MeshKit+Builder end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
