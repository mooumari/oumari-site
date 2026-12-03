if ( TRACE ) { TRACE( JSON.parse( '["CrowdTitan.Art#LitShader#get","CrowdTitan.Art#LowSphere#get","CrowdTitan.Art#Font#get","CrowdTitan.Art#Star#get","CrowdTitan.Art#Vignette#get","CrowdTitan.Art#VGradient#get","CrowdTitan.Art#Rays#get","CrowdTitan.Art#Round#get","CrowdTitan.Art#BoxSprite#get","CrowdTitan.Art#Ring#get","CrowdTitan.Art#init","CrowdTitan.Art#NewMat","CrowdTitan.Art#K$1","CrowdTitan.Art#K","CrowdTitan.Art#Web","CrowdTitan.Art#Lit","CrowdTitan.Art#Glass","CrowdTitan.Art#PrimMesh","CrowdTitan.Art#Hash","CrowdTitan.Art#Noise","CrowdTitan.Art#Fbm","CrowdTitan.Art#StoneTex","CrowdTitan.Art#Stone","CrowdTitan.Art#Metal","CrowdTitan.Art#Box","CrowdTitan.Art#Baked","CrowdTitan.Art#MakeStar","CrowdTitan.Art#Inside","CrowdTitan.Art#MakeVignette","CrowdTitan.Art#MakeVGradient","CrowdTitan.Art#MakeRays","CrowdTitan.Art#MakeRoundBox","CrowdTitan.Art#MakeCircle","CrowdTitan.CharacterSet#Load","CrowdTitan.CharacterSet#init","CrowdTitan.CrowdTitanGame#init","CrowdTitan.CrowdTitanGame#Shatter","CrowdTitan.CrowdTitanGame#Prim","CrowdTitan.CrowdTitanGame#Block","CrowdTitan.CrowdTitanGame#GlueGate","CrowdTitan.CrowdTitanGame#Text3D","CrowdTitan.CrowdTitanGame#SpawnRig","CrowdTitan.CrowdTitanGame#Cta","CrowdTitan.CrowdTitanGame#Restart","CrowdTitan.CrowdTitanGame#Fade","CrowdTitan.CrowdTitanGame#MultText","CrowdTitan.CrowdTitanGame#Offset","CrowdTitan.CrowdTitanGame#EaseOutElastic","CrowdTitan.CrowdTitanGame#Auto#get","CrowdTitan.CrowdTitanGame#SquadK#get","CrowdTitan.CrowdTitanGame#SquadRows#get","CrowdTitan.CrowdTitanGame#BaseTitanScale#get","CrowdTitan.CrowdTitanGame#TitanScale#get","CrowdTitan.CrowdTitanGame#TitanHeight#get","CrowdTitan.CrowdTitanGame#Power#get","CrowdTitan.CrowdTitanGame#UnitScale#get","CrowdTitan.CrowdTitanGame#Frames#get","CrowdTitan.CrowdTitanGame#SquadLat#get","CrowdTitan.CrowdTitanGame#SquadDepth#get","CrowdTitan.CrowdTitanGame#BossCenterH#get","CrowdTitan.CrowdTitanGame#init","CrowdTitan.CrowdTitanGame#Awake","CrowdTitan.CrowdTitanGame#BuildWorld","CrowdTitan.CrowdTitanGame#TunePostFx","CrowdTitan.CrowdTitanGame#BuildLevel","CrowdTitan.CrowdTitanGame#AddGate","CrowdTitan.CrowdTitanGame#SetGateHeight","CrowdTitan.CrowdTitanGame#GrowTitanGates","CrowdTitan.CrowdTitanGame#UpdateGateGrowth","CrowdTitan.CrowdTitanGame#BuildWall","CrowdTitan.CrowdTitanGame#BuildBonusWall","CrowdTitan.CrowdTitanGame#BuildBoss","CrowdTitan.CrowdTitanGame#BuildTitan","CrowdTitan.CrowdTitanGame#BuildShockwave","CrowdTitan.CrowdTitanGame#Update","CrowdTitan.CrowdTitanGame#HandleKeys","CrowdTitan.CrowdTitanGame#Steer","CrowdTitan.CrowdTitanGame#UpdateIntro","CrowdTitan.CrowdTitanGame#StartRun","CrowdTitan.CrowdTitanGame#UpdateRun","CrowdTitan.CrowdTitanGame#ApplyGate","CrowdTitan.CrowdTitanGame#SpawnSquadRig","CrowdTitan.CrowdTitanGame#SquadPos","CrowdTitan.CrowdTitanGame#StartMerge","CrowdTitan.CrowdTitanGame#UpdateMerge","CrowdTitan.CrowdTitanGame#BecomeTitan","CrowdTitan.CrowdTitanGame#BecomeMega","CrowdTitan.CrowdTitanGame#UpdateClash","CrowdTitan.CrowdTitanGame#UpdateChargers","CrowdTitan.CrowdTitanGame#UpdateFlyers","CrowdTitan.CrowdTitanGame#AllPastWall","CrowdTitan.CrowdTitanGame#SmashWall","CrowdTitan.CrowdTitanGame#Explode","CrowdTitan.CrowdTitanGame#UpdateDebris","CrowdTitan.CrowdTitanGame#BackToRun","CrowdTitan.CrowdTitanGame#StartBoss","CrowdTitan.CrowdTitanGame#UpdateBoss","CrowdTitan.CrowdTitanGame#StartFinisher","CrowdTitan.CrowdTitanGame#UpdateWon","CrowdTitan.CrowdTitanGame#Kick","CrowdTitan.CrowdTitanGame#KickFoot","CrowdTitan.CrowdTitanGame#BossBelly","CrowdTitan.CrowdTitanGame#FlyBoss","CrowdTitan.CrowdTitanGame#BreakBonus","CrowdTitan.CrowdTitanGame#StopAtWall","CrowdTitan.CrowdTitanGame#Land","CrowdTitan.CrowdTitanGame#Lose","CrowdTitan.CrowdTitanGame#UpdateLost","CrowdTitan.CrowdTitanGame#ShowEndOnce","CrowdTitan.CrowdTitanGame#AdTimer","CrowdTitan.CrowdTitanGame#KillPlayer","CrowdTitan.CrowdTitanGame#UpdateCounter","CrowdTitan.CrowdTitanGame#SyncUnits","CrowdTitan.CrowdTitanGame#KillFront","CrowdTitan.CrowdTitanGame#Pop","CrowdTitan.CrowdTitanGame#UpdateDying","CrowdTitan.CrowdTitanGame#UnitTarget","CrowdTitan.CrowdTitanGame#RedTarget","CrowdTitan.CrowdTitanGame#MoveUnits","CrowdTitan.CrowdTitanGame#AssignSlots","CrowdTitan.CrowdTitanGame#Layout","CrowdTitan.CrowdTitanGame#Separate","CrowdTitan.CrowdTitanGame#AnimateObjects","CrowdTitan.CrowdTitanGame#SetEmission","CrowdTitan.CrowdTitanGame#UpdateCamera","CrowdTitan.CrowdTitanGame#UpdateUI","CrowdTitan.CrowdTitanGame#Caption","CrowdTitan.CrowdTitanGame#Draw","CrowdTitan.CrowdTitanGame.BonusWall#init","CrowdTitan.CrowdTitanGame.Charger#getDefaultValue","CrowdTitan.CrowdTitanGame.Charger#init","CrowdTitan.CrowdTitanGame.Charger#ctor","CrowdTitan.CrowdTitanGame.Charger#getHashCode","CrowdTitan.CrowdTitanGame.Charger#equals","CrowdTitan.CrowdTitanGame.Charger#$clone","CrowdTitan.CrowdTitanGame.Debris#init","CrowdTitan.CrowdTitanGame.Dying#getDefaultValue","CrowdTitan.CrowdTitanGame.Dying#init","CrowdTitan.CrowdTitanGame.Dying#ctor","CrowdTitan.CrowdTitanGame.Dying#getHashCode","CrowdTitan.CrowdTitanGame.Dying#equals","CrowdTitan.CrowdTitanGame.Dying#$clone","CrowdTitan.CrowdTitanGame.Flyer#getDefaultValue","CrowdTitan.CrowdTitanGame.Flyer#init","CrowdTitan.CrowdTitanGame.Flyer#ctor","CrowdTitan.CrowdTitanGame.Flyer#getHashCode","CrowdTitan.CrowdTitanGame.Flyer#equals","CrowdTitan.CrowdTitanGame.Flyer#$clone","CrowdTitan.CrowdTitanGame.Gate#init","CrowdTitan.CrowdTitanGame.Opt#Label#get","CrowdTitan.CrowdTitanGame.Opt#CrowdLabel#get","CrowdTitan.CrowdTitanGame.Opt#Short#get","CrowdTitan.CrowdTitanGame.Opt#Col#get","CrowdTitan.CrowdTitanGame.Opt#ctor","CrowdTitan.CrowdTitanGame.Rig#init","CrowdTitan.CrowdTitanGame.Unit#init","CrowdTitan.CrowdTitanGame.Wall#init","CrowdTitan.Fx#init","CrowdTitan.Fx#CubeData","CrowdTitan.Fx#Corner","CrowdTitan.Fx#init","CrowdTitan.Fx#ColIdx","CrowdTitan.Fx#Burst","CrowdTitan.Fx#Shards","CrowdTitan.Fx#Ring","CrowdTitan.Fx#Confetti","CrowdTitan.Fx#Update","CrowdTitan.Fx#Draw","CrowdTitan.Fx.P#getDefaultValue","CrowdTitan.Fx.P#init","CrowdTitan.Fx.P#ctor","CrowdTitan.Fx.P#getHashCode","CrowdTitan.Fx.P#equals","CrowdTitan.Fx.P#$clone","CrowdTitan.GameConfig#init","CrowdTitan.GameUI#init","CrowdTitan.GameUI#RT","CrowdTitan.GameUI#Stretch","CrowdTitan.GameUI#SetTop","CrowdTitan.GameUI#Img","CrowdTitan.GameUI#Txt","CrowdTitan.GameUI#BuildHand","CrowdTitan.GameUI#EaseOutBack","CrowdTitan.GameUI#init","CrowdTitan.GameUI#ctor","CrowdTitan.GameUI#Layer","CrowdTitan.GameUI#MakePill","CrowdTitan.GameUI#SetCaption","CrowdTitan.GameUI#SetProgress","CrowdTitan.GameUI#HideProgress","CrowdTitan.GameUI#SetMilestones","CrowdTitan.GameUI#SetPill","CrowdTitan.GameUI#SetBoss","CrowdTitan.GameUI#SetHand","CrowdTitan.GameUI#SetHint","CrowdTitan.GameUI#Flash","CrowdTitan.GameUI#Float","CrowdTitan.GameUI#BigText","CrowdTitan.GameUI#UpdateBig","CrowdTitan.GameUI#ShowEnd","CrowdTitan.GameUI#Update","CrowdTitan.GameUI#OnScreen","CrowdTitan.GameUI.Floater#init","CrowdTitan.GameUI.Mark#getDefaultValue","CrowdTitan.GameUI.Mark#init","CrowdTitan.GameUI.Mark#$ctor1","CrowdTitan.GameUI.Mark#ctor","CrowdTitan.GameUI.Mark#getHashCode","CrowdTitan.GameUI.Mark#equals","CrowdTitan.GameUI.Mark#$clone","CrowdTitan.GameUI.MarkDot#init","CrowdTitan.GameUI.Pill#init","CrowdTitan.Merger#init","CrowdTitan.Merger#Merge","CrowdTitan.Merger.Group#init","CrowdTitan.Merger.Result#init","CrowdTitan.Merger.Result#Undo","CrowdTitan.MeshPool#init","CrowdTitan.MeshPool#ctor","CrowdTitan.MeshPool#Begin","CrowdTitan.MeshPool#Add","CrowdTitan.MeshPool#End","CrowdTitan.Sfx#init","CrowdTitan.Sfx#Sweep","CrowdTitan.Sfx#Make","CrowdTitan.Sfx#Awake","CrowdTitan.Sfx#MakeAll","CrowdTitan.Sfx#Play","CrowdTitan.Sfx#Tick"]' ) ); }
/**
 * @version 1.0.9834.1101
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*CrowdTitan.Art start.*/
    /** @namespace CrowdTitan */

    /**
     * Makes every material, mesh and sprite from code, so the game needs no art files.
     *
     * @static
     * @abstract
     * @public
     * @class CrowdTitan.Art
     */
    Bridge.define("CrowdTitan.Art", {
        statics: {
            fields: {
                litShader: null,
                cache: null,
                prims: null,
                guy: null,
                round: null,
                ring: null,
                lowSphere: null,
                texCache: null,
                boxes: null,
                /**
                 * Editor bake: true = always paint pictures from code (to save them), never load the saved ones.
                 *
                 * @static
                 * @public
                 * @memberof CrowdTitan.Art
                 * @type boolean
                 */
                Bake: false,
                font: null,
                star: null,
                vgrad: null,
                rays: null,
                vignette: null,
                box: null
            },
            props: {
                LitShader: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#LitShader#get", this ); }

                        if (!UnityEngine.Object.op_Implicit(CrowdTitan.Art.litShader)) {
                            CrowdTitan.Art.litShader = UnityEngine.Shader.Find("Universal Render Pipeline/Lit");
                        }
                        if (!UnityEngine.Object.op_Implicit(CrowdTitan.Art.litShader)) {
                            UnityEngine.Debug.LogError$2("URP Lit shader not found");
                        }
                        return CrowdTitan.Art.litShader;
                    }
                },
                /**
                 * A cheap round ball (radius 0.5, about 150 triangles) for soft far-away things like clouds.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function LowSphere
                 * @type UnityEngine.Mesh
                 */
                LowSphere: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#LowSphere#get", this ); }

                        var $t, $t1;
                        if (UnityEngine.Object.op_Implicit(CrowdTitan.Art.lowSphere)) {
                            return CrowdTitan.Art.lowSphere;
                        }
                        var lon = 12, lat = 7;
                        var v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                        var t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                        for (var a = 0; a <= lat; a = (a + 1) | 0) {
                            var th = UnityEngine.Mathf.PI * a / lat;
                            for (var b = 0; b <= lon; b = (b + 1) | 0) {
                                var ph = 6.28318548 * b / lon;
                                v.add(new pc.Vec3( Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph) ).clone().scale( 0.5 ));
                            }
                        }
                        for (var a1 = 0; a1 < lat; a1 = (a1 + 1) | 0) {
                            for (var b1 = 0; b1 < lon; b1 = (b1 + 1) | 0) {
                                var i0 = (Bridge.Int.mul(a1, (13)) + b1) | 0, i1 = (((i0 + lon) | 0) + 1) | 0;
                                if (a1 > 0) {
                                    t.add(i0);
                                    t.add(((i0 + 1) | 0));
                                    t.add(i1);
                                }
                                if (a1 < 6) {
                                    t.add(((i0 + 1) | 0));
                                    t.add(((i1 + 1) | 0));
                                    t.add(i1);
                                }
                            }
                        }
                        var n = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                        $t = Bridge.getEnumerator(v);
                        try {
                            while ($t.moveNext()) {
                                var p = $t.Current.$clone();
                                n.add(p.clone().normalize().$clone());
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                        CrowdTitan.Art.lowSphere = ($t1 = new UnityEngine.Mesh.ctor(), $t1.name = "LowSphere", $t1);
                        CrowdTitan.Art.lowSphere.SetVertices(v);
                        CrowdTitan.Art.lowSphere.SetNormals(n);
                        CrowdTitan.Art.lowSphere.SetUVs(0, new (System.Collections.Generic.List$1(UnityEngine.Vector2)).$ctor1(System.Array.init(v.Count, function (){
                            return new UnityEngine.Vector2();
                        }, UnityEngine.Vector2)));
                        CrowdTitan.Art.lowSphere.SetTriangles(t, 0);
                        CrowdTitan.Art.lowSphere.RecalculateBounds();
                        return CrowdTitan.Art.lowSphere;
                    }
                },
                /**
                 * The chunky cartoon font (Lilita One) as a TextMeshPro font, or null to use TMP's default.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function Font
                 * @type TMPro.TMP_FontAsset
                 */
                Font: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Font#get", this ); }

                        // Note: the font is made at runtime and Unity throws it away when play mode stops,
                        // so always rebuild it when it's gone (don't just remember "I tried once").
                        if (UnityEngine.Object.op_Implicit(CrowdTitan.Art.font)) {
                            return CrowdTitan.Art.font;
                        }
                        CrowdTitan.Art.font = UnityEngine.Resources.Load(TMPro.TMP_FontAsset, "Fonts/LilitaSDF"); // playable: a saved (static) font
                        if (UnityEngine.Object.op_Implicit(CrowdTitan.Art.font)) {
                            return CrowdTitan.Art.font;
                        }
                        var set = CrowdTitan.CharacterSet.Load();
                        if (UnityEngine.Object.op_Implicit(set) && UnityEngine.Object.op_Implicit(set.font)) {
                            CrowdTitan.Art.font = TMPro.TMP_FontAsset.CreateFontAsset$1(set.font, 90, 9, UnityEngine.TextCore.LowLevel.GlyphRenderMode.SDFAA, 1024, 1024);
                            CrowdTitan.Art.font.name = "LilitaOne SDF";
                        }
                        return CrowdTitan.Art.font;
                    }
                },
                /**
                 * A white five-point star.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function Star
                 * @type UnityEngine.Sprite
                 */
                Star: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Star#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.star) ? CrowdTitan.Art.star : (($t = CrowdTitan.Art.Baked("Star") || CrowdTitan.Art.MakeStar(), CrowdTitan.Art.star = $t, $t));
                    }
                },
                /**
                 * Soft dark corners (see-through in the middle), for the web build's vignette.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function Vignette
                 * @type UnityEngine.Sprite
                 */
                Vignette: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Vignette#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.vignette) ? CrowdTitan.Art.vignette : (($t = CrowdTitan.Art.Baked("Vignette") || CrowdTitan.Art.MakeVignette(), CrowdTitan.Art.vignette = $t, $t));
                    }
                },
                /**
                 * Vertical fade: dark at the top and bottom, see-through in the middle.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function VGradient
                 * @type UnityEngine.Sprite
                 */
                VGradient: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#VGradient#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.vgrad) ? CrowdTitan.Art.vgrad : (($t = CrowdTitan.Art.Baked("VGradient") || CrowdTitan.Art.MakeVGradient(), CrowdTitan.Art.vgrad = $t, $t));
                    }
                },
                /**
                 * Sun rays (soft wedges) to spin behind the stars.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function Rays
                 * @type UnityEngine.Sprite
                 */
                Rays: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Rays#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.rays) ? CrowdTitan.Art.rays : (($t = CrowdTitan.Art.Baked("Rays") || CrowdTitan.Art.MakeRays(), CrowdTitan.Art.rays = $t, $t));
                    }
                },
                /**
                 * White circle. Used "sliced" it becomes a pill or rounded box of any size.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function Round
                 * @type UnityEngine.Sprite
                 */
                Round: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Round#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.round) ? CrowdTitan.Art.round : (($t = CrowdTitan.Art.Baked("Round") || CrowdTitan.Art.MakeCircle(false), CrowdTitan.Art.round = $t, $t));
                    }
                },
                /**
                 * Web build: Luna ignores 9-slice corners, so rounded boxes use this ready-drawn box, stretched.
                 *
                 * @static
                 * @public
                 * @readonly
                 * @memberof CrowdTitan.Art
                 * @function BoxSprite
                 * @type UnityEngine.Sprite
                 */
                BoxSprite: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#BoxSprite#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.box) ? CrowdTitan.Art.box : (($t = CrowdTitan.Art.Baked("RoundBox") || CrowdTitan.Art.MakeRoundBox(), CrowdTitan.Art.box = $t, $t));
                    }
                },
                Ring: {
                    get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Ring#get", this ); }

                        var $t;
                        return UnityEngine.Object.op_Implicit(CrowdTitan.Art.ring) ? CrowdTitan.Art.ring : (($t = CrowdTitan.Art.Baked("Ring") || CrowdTitan.Art.MakeCircle(true), CrowdTitan.Art.ring = $t, $t));
                    }
                }
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#init", this ); }

                    this.cache = new (System.Collections.Generic.Dictionary$2(System.String,UnityEngine.Material)).ctor();
                    this.prims = new (System.Collections.Generic.Dictionary$2(UnityEngine.PrimitiveType,UnityEngine.Mesh)).ctor();
                    this.texCache = new (System.Collections.Generic.Dictionary$2(System.String,UnityEngine.Texture2D)).ctor();
                    this.boxes = new (System.Collections.Generic.Dictionary$2(UnityEngine.Vector4,UnityEngine.Mesh)).ctor();
                }
            },
            methods: {
                /*CrowdTitan.Art.NewMat:static start.*/
                /**
                 * Playable: new materials are copies of ready-made ones in Resources/ShaderRefs (the web build only knows
                 shaders that some saved material uses, and it doesn't fill in a shader's default values by itself).
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {string}                  template
                 * @return  {UnityEngine.Material}
                 */
                NewMat: function (template) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#NewMat", this ); }

                    var t = UnityEngine.Resources.Load(UnityEngine.Material, "ShaderRefs/" + (template || ""));
                    return UnityEngine.Object.op_Implicit(t) ? new UnityEngine.Material.$ctor1(t) : new UnityEngine.Material.$ctor2(CrowdTitan.Art.LitShader);
                },
                /*CrowdTitan.Art.NewMat:static end.*/

                /*CrowdTitan.Art.K$1:static start.*/
                /**
                 * A short text key for a color (no ToString formats: the web compiler is picky).
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Color}    c
                 * @return  {string}
                 */
                K$1: function (c) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#K$1", this ); }

                    return Math.round(c.r * 1000) + "_" + Math.round(c.g * 1000) + "_" + Math.round(c.b * 1000) + "_" + Math.round(c.a * 1000);
                },
                /*CrowdTitan.Art.K$1:static end.*/

                /*CrowdTitan.Art.K:static start.*/
                K: function (f) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#K", this ); }

                    return Bridge.toString(Math.round(f * 1000));
                },
                /*CrowdTitan.Art.K:static end.*/

                /*CrowdTitan.Art.Web:static start.*/
                /**
                 * Web build color grade (it has no post-processing): stone gets warmer and a bit darker,
                 colors get a bit more saturated, like the video's color grading. In the Editor: unchanged.
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Color}    c        
                 * @param   {boolean}              stone
                 * @return  {UnityEngine.Color}
                 */
                Web: function (c, stone) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Web", this ); }

                    if (stone === void 0) { stone = false; }
                    if (stone) {
                        return new pc.Color( c.r * 0.95, c.g * 0.88, c.b * 0.78, c.a );
                    }
                    var g = (c.r + c.g + c.b) / 3.0;
                    return new pc.Color( Math.max(0, Math.min(1, g + (c.r - g) * 1.25)), Math.max(0, Math.min(1, g + (c.g - g) * 1.25)), Math.max(0, Math.min(1, g + (c.b - g) * 1.25)), c.a );
                },
                /*CrowdTitan.Art.Web:static end.*/

                /*CrowdTitan.Art.Lit:static start.*/
                Lit: function (c, smooth, emission) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Lit", this ); }

                    if (smooth === void 0) { smooth = 0.3; }
                    if (emission === void 0) { emission = 0.0; }
                    var key = "L" + (CrowdTitan.Art.K$1(c.$clone()) || "") + "|" + (CrowdTitan.Art.K(smooth) || "") + "|" + (CrowdTitan.Art.K(emission) || "");
                    var m = { };
                    if (CrowdTitan.Art.cache.tryGetValue(key, m) && UnityEngine.Object.op_Implicit(m.v)) {
                        return m.v;
                    }
                    m.v = CrowdTitan.Art.NewMat("Lit");
                    m.v.name = key;
                    m.v.SetColor$1("_BaseColor", CrowdTitan.Art.Web(c));
                    m.v.SetFloat$1("_Smoothness", smooth);
                    if (emission > 0.0) {
                        m.v.EnableKeyword("_EMISSION");
                        m.v.SetColor$1("_EmissionColor", new pc.Color( c.r * emission, c.g * emission, c.b * emission, c.a * emission ));
                    }
                    CrowdTitan.Art.cache.setItem(key, m.v);
                    return m.v;
                },
                /*CrowdTitan.Art.Lit:static end.*/

                /*CrowdTitan.Art.Glass:static start.*/
                /**
                 * See-through colored glass, used for the gates.
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Color}       c
                 * @return  {UnityEngine.Material}
                 */
                Glass: function (c) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Glass", this ); }

                    var $t;
                    var key = "G" + (CrowdTitan.Art.K$1(c.$clone()) || "");
                    var m = { };
                    if (CrowdTitan.Art.cache.tryGetValue(key, m) && UnityEngine.Object.op_Implicit(m.v)) {
                        return m.v;
                    }
                    m.v = CrowdTitan.Art.NewMat("Glass");
                    m.v.name = key;
                    m.v.SetColor$1("_BaseColor", CrowdTitan.Art.Web(c));
                    m.v.SetFloat$1("_Smoothness", 0.9);
                    m.v.SetFloat$1("_Surface", 1.0);
                    m.v.SetFloat$1("_Blend", 0.0);
                    m.v.SetFloat$1("_SrcBlend", UnityEngine.Rendering.BlendMode.SrcAlpha);
                    m.v.SetFloat$1("_DstBlend", UnityEngine.Rendering.BlendMode.OneMinusSrcAlpha);
                    m.v.SetFloat$1("_SrcBlendAlpha", UnityEngine.Rendering.BlendMode.One);
                    m.v.SetFloat$1("_DstBlendAlpha", UnityEngine.Rendering.BlendMode.OneMinusSrcAlpha);
                    m.v.SetFloat$1("_ZWrite", 0.0);
                    m.v.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
                    m.v.EnableKeyword("_EMISSION");
                    m.v.SetColor$1("_EmissionColor", ($t = new pc.Color( c.r, c.g, c.b, 1 ), new pc.Color( $t.r * 0.35, $t.g * 0.35, $t.b * 0.35, $t.a * 0.35 )));
                    m.v.renderQueue = 2950; // draw before the gate text, so the text stays crisp on top
                    CrowdTitan.Art.cache.setItem(key, m.v);
                    return m.v;
                },
                /*CrowdTitan.Art.Glass:static end.*/

                /*CrowdTitan.Art.PrimMesh:static start.*/
                PrimMesh: function (t) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#PrimMesh", this ); }

                    var m = { };
                    if (CrowdTitan.Art.prims.tryGetValue(t, m) && UnityEngine.Object.op_Implicit(m.v)) {
                        return m.v;
                    }
                    var go = UnityEngine.GameObject.CreatePrimitive(t);
                    m.v = go.GetComponent(UnityEngine.MeshFilter).sharedMesh;
                    UnityEngine.Object.Destroy(go);
                    CrowdTitan.Art.prims.setItem(t, m.v);
                    return m.v;
                },
                /*CrowdTitan.Art.PrimMesh:static end.*/

                /*CrowdTitan.Art.Hash:static start.*/
                Hash: function (x, y, seed) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Hash", this ); }

                    var h = (((Bridge.Int.mul(x, 374761393) + Bridge.Int.mul(y, 668265263)) | 0) + Bridge.Int.mul(seed, 982451653)) | 0;
                    h = Bridge.Int.mul((h ^ (h >> 13)), 1274126177);
                    return ((h ^ (h >> 16)) & 65535) / 65535.0;
                },
                /*CrowdTitan.Art.Hash:static end.*/

                /*CrowdTitan.Art.Noise:static start.*/
                /**
                 * Smooth value noise, tiling with period p.
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {number}    x       
                 * @param   {number}    y       
                 * @param   {number}    p       
                 * @param   {number}    seed
                 * @return  {number}
                 */
                Noise: function (x, y, p, seed) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Noise", this ); }

                    var x0 = Math.floor(x), y0 = Math.floor(y);
                    var fx = x - x0, fy = y - y0;
                    fx = fx * fx * (3 - 2 * fx);
                    fy = fy * fy * (3 - 2 * fy);
                    var X0 = ((((x0 % p) + p) | 0)) % p, Y0 = ((((y0 % p) + p) | 0)) % p, X1 = (((X0 + 1) | 0)) % p, Y1 = (((Y0 + 1) | 0)) % p;
                    var a = CrowdTitan.Art.Hash(X0, Y0, seed), b = CrowdTitan.Art.Hash(X1, Y0, seed), c = CrowdTitan.Art.Hash(X0, Y1, seed), d = CrowdTitan.Art.Hash(X1, Y1, seed);
                    return pc.math.lerp(pc.math.lerp(a, b, fx), pc.math.lerp(c, d, fx), fy);
                },
                /*CrowdTitan.Art.Noise:static end.*/

                /*CrowdTitan.Art.Fbm:static start.*/
                Fbm: function (u, v, seed) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Fbm", this ); }

                    var n = 0, amp = 0.5;
                    var p = 8;
                    for (var o = 0; o < 4; o = (o + 1) | 0, amp *= 0.5, p = Bridge.Int.mul(p, 2)) {
                        n += CrowdTitan.Art.Noise(u * p, v * p, p, ((seed + o) | 0)) * amp;
                    }
                    return n;
                },
                /*CrowdTitan.Art.Fbm:static end.*/

                /*CrowdTitan.Art.StoneTex:static start.*/
                /**
                 * Grey-scale stone textures (tinted by the material color). kind: "paving" (big road slabs),
                 "brick" (wall bricks), "block" (one chunky block with bevel), "ground" (soft dirt).
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {string}                   kind
                 * @return  {UnityEngine.Texture2D}
                 */
                StoneTex: function (kind) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#StoneTex", this ); }

                    var $t;
                    var t = { };
                    if (CrowdTitan.Art.texCache.tryGetValue(kind, t) && UnityEngine.Object.op_Implicit(t.v)) {
                        return t.v;
                    }
                    t.v = CrowdTitan.Art.Bake ? null : UnityEngine.Resources.Load(UnityEngine.Texture2D, "Baked/Stone_" + (kind || "")); // playable: painted once in the Editor
                    if (UnityEngine.Object.op_Implicit(t.v)) {
                        CrowdTitan.Art.texCache.setItem(kind, t.v);
                        return t.v;
                    }
                    var S = 256;
                    t.v = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, true), $t.wrapMode = UnityEngine.TextureWrapMode.Repeat, $t.filterMode = UnityEngine.FilterMode.Trilinear, $t.anisoLevel = 4, $t.name = kind, $t);
                    var px = System.Array.init(65536, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    var rows = Bridge.referenceEquals(kind, "brick") ? 4 : Bridge.referenceEquals(kind, "paving") ? 2 : 1;
                    var cols = Bridge.referenceEquals(kind, "brick") ? 2 : Bridge.referenceEquals(kind, "paving") ? 2 : 1;
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var u = x / 256.0, v = y / 256.0;
                            var grain = CrowdTitan.Art.Fbm(u, v, Bridge.Int.mul(kind.length, 7));
                            var val;
                            if (Bridge.referenceEquals(kind, "ground")) {
                                val = 0.85 + (grain - 0.5) * 0.15;
                            } else {
                                // which block are we in, and how far from its edge
                                var rv = v * rows;
                                var row = Math.floor(rv);
                                var shift = Bridge.referenceEquals(kind, "brick") && row % 2 === 1 ? 0.5 : Bridge.referenceEquals(kind, "paving") && row % 2 === 1 ? 0.35 : 0.0;
                                var ru = u * cols + shift;
                                var col = Math.floor(ru);
                                var fu = ru - col, fv = rv - row;
                                var edge = UnityEngine.Mathf.Min(UnityEngine.Mathf.Min(fu, 1 - fu) / cols, UnityEngine.Mathf.Min(fv, 1 - fv) / rows) * S; // pixels to edge
                                var mortar = Bridge.referenceEquals(kind, "block") ? 2.0 : 2.5;
                                var bevel = Bridge.referenceEquals(kind, "block") ? 16.0 : 9.0;
                                var tone = 0.93 + (CrowdTitan.Art.Hash(((((col % cols) + cols) | 0)) % cols, row, 5) - 0.5) * 0.05; // stones almost the same shade: clean, not busy
                                if (edge < mortar) {
                                    val = 0.8;
                                } else {
                                    var b = Math.max(0, Math.min(1, (edge - mortar) / bevel));
                                    var lightSide = (fv > 0.5 ? 0.06 : -0.05) * (1 - b); // top edge a bit lighter, bottom darker
                                    val = tone * pc.math.lerp(0.9, 1.0, Math.sqrt(b)) + lightSide * 0.4 + (grain - 0.5) * 0.05;
                                }
                            }
                            var c = Bridge.Int.clipu8(Math.max(0, Math.min(1, val)) * 255);
                            px[((Bridge.Int.mul(y, S) + x) | 0)] = new UnityEngine.Color32.$ctor1(c, c, c, 255);
                        }
                    }
                    t.v.SetPixels32$1(px);
                    t.v.Apply$1(true);
                    CrowdTitan.Art.texCache.setItem(kind, t.v);
                    return t.v;
                },
                /*CrowdTitan.Art.StoneTex:static end.*/

                /*CrowdTitan.Art.Stone:static start.*/
                /**
                 * A lit material with a stone texture, tinted by color c.
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Color}       c         
                 * @param   {string}                  kind      
                 * @param   {number}                  smooth
                 * @return  {UnityEngine.Material}
                 */
                Stone: function (c, kind, smooth) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Stone", this ); }

                    if (smooth === void 0) { smooth = 0.15; }
                    var key = "S" + (kind || "") + (CrowdTitan.Art.K$1(c.$clone()) || "") + "|" + (CrowdTitan.Art.K(smooth) || "");
                    var m = { };
                    if (CrowdTitan.Art.cache.tryGetValue(key, m) && UnityEngine.Object.op_Implicit(m.v)) {
                        return m.v;
                    }
                    m.v = CrowdTitan.Art.NewMat("Lit");
                    m.v.name = key;
                    m.v.SetColor$1("_BaseColor", CrowdTitan.Art.Web(c, true));
                    m.v.SetTexture$1("_BaseMap", CrowdTitan.Art.StoneTex(kind));
                    m.v.SetFloat$1("_Smoothness", smooth);
                    CrowdTitan.Art.cache.setItem(key, m.v);
                    return m.v;
                },
                /*CrowdTitan.Art.Stone:static end.*/

                /*CrowdTitan.Art.Metal:static start.*/
                /**
                 * Shiny metal, for gate posts and rings.
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Color}       c           
                 * @param   {number}                  smooth      
                 * @param   {number}                  metallic    
                 * @param   {number}                  emission
                 * @return  {UnityEngine.Material}
                 */
                Metal: function (c, smooth, metallic, emission) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Metal", this ); }

                    if (smooth === void 0) { smooth = 0.75; }
                    if (metallic === void 0) { metallic = 0.7; }
                    if (emission === void 0) { emission = 0.0; }
                    var key = "M" + (CrowdTitan.Art.K$1(c.$clone()) || "") + "|" + (CrowdTitan.Art.K(smooth) || "") + "|" + (CrowdTitan.Art.K(metallic) || "") + "|" + (CrowdTitan.Art.K(emission) || "");
                    var m = { };
                    if (CrowdTitan.Art.cache.tryGetValue(key, m) && UnityEngine.Object.op_Implicit(m.v)) {
                        return m.v;
                    }
                    m.v = CrowdTitan.Art.NewMat("Lit");
                    m.v.name = key;
                    m.v.SetColor$1("_BaseColor", CrowdTitan.Art.Web(c));
                    m.v.SetFloat$1("_Smoothness", smooth);
                    m.v.SetFloat$1("_Metallic", metallic);
                    if (emission > 0.0) {
                        m.v.EnableKeyword("_EMISSION");
                        m.v.SetColor$1("_EmissionColor", new pc.Color( c.r * emission, c.g * emission, c.b * emission, c.a * emission ));
                    }
                    CrowdTitan.Art.cache.setItem(key, m.v);
                    return m.v;
                },
                /*CrowdTitan.Art.Metal:static end.*/

                /*CrowdTitan.Art.Box:static start.*/
                /**
                 * A box of the given size whose texture repeats every "tile" meters (no stretching on long boxes).
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Art
                 * @memberof CrowdTitan.Art
                 * @param   {UnityEngine.Vector3}    size    
                 * @param   {number}                 tile
                 * @return  {UnityEngine.Mesh}
                 */
                Box: function (size, tile) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Box", this ); }

                    var $t;
                    var Face = null;
                    var key = new pc.Vec4( size.x, size.y, size.z, tile );
                    var mesh = { };
                    if (CrowdTitan.Art.boxes.tryGetValue(key.$clone(), mesh) && UnityEngine.Object.op_Implicit(mesh.v)) {
                        return mesh.v;
                    }
                    var h = size.$clone().clone().scale( 0.5 );
                    var v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                    var n = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                    var uv = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                    var tri = new (System.Collections.Generic.List$1(System.Int32)).ctor();

                    Face = function (normal, right, up, w, hgt) {
                        var i = v.Count;
                        var c = new pc.Vec3().mul2( normal, h );
                        var r = right.$clone().clone().scale( (w * 0.5) );
                        var u = up.$clone().clone().scale( (hgt * 0.5) );
                        v.add(c.$clone().sub( r ).sub( u ));
                        v.add(c.$clone().add( r ).sub( u ));
                        v.add(c.$clone().add( r ).add( u ));
                        v.add(c.$clone().sub( r ).add( u ));
                        for (var k = 0; k < 4; k = (k + 1) | 0) {
                            n.add(normal.$clone());
                        }
                        var uw = tile > 0.0 ? w / tile : 1.0, uh = tile > 0.0 ? hgt / tile : 1.0; // tile 0 = one picture per face
                        uv.add(new pc.Vec2( 0, 0 ));
                        uv.add(new pc.Vec2( uw, 0 ));
                        uv.add(new pc.Vec2( uw, uh ));
                        uv.add(new pc.Vec2( 0, uh ));
                        tri.add(i);
                        tri.add(((i + 2) | 0));
                        tri.add(((i + 1) | 0));
                        tri.add(i);
                        tri.add(((i + 3) | 0));
                        tri.add(((i + 2) | 0));
                    };
                    Face(new pc.Vec3( 0, 0, 1 ), pc.Vec3.LEFT.clone(), pc.Vec3.UP.clone(), size.x, size.y);
                    Face(new pc.Vec3( 0, 0, -1 ), pc.Vec3.RIGHT.clone(), pc.Vec3.UP.clone(), size.x, size.y);
                    Face(pc.Vec3.RIGHT.clone(), new pc.Vec3( 0, 0, 1 ), pc.Vec3.UP.clone(), size.z, size.y);
                    Face(pc.Vec3.LEFT.clone(), new pc.Vec3( 0, 0, -1 ), pc.Vec3.UP.clone(), size.z, size.y);
                    Face(pc.Vec3.UP.clone(), pc.Vec3.RIGHT.clone(), new pc.Vec3( 0, 0, 1 ), size.x, size.z);
                    Face(pc.Vec3.DOWN.clone(), pc.Vec3.RIGHT.clone(), new pc.Vec3( 0, 0, -1 ), size.x, size.z);
                    mesh.v = ($t = new UnityEngine.Mesh.ctor(), $t.name = "Box", $t);
                    mesh.v.SetVertices(v);
                    mesh.v.SetNormals(n);
                    mesh.v.SetUVs(0, uv);
                    mesh.v.SetTriangles(tri, 0);
                    mesh.v.RecalculateBounds();
                    CrowdTitan.Art.boxes.setItem(key, mesh.v);
                    return mesh.v;
                },
                /*CrowdTitan.Art.Box:static end.*/

                /*CrowdTitan.Art.Baked:static start.*/
                Baked: function (name) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Baked", this ); }

                    return CrowdTitan.Art.Bake ? null : UnityEngine.Resources.Load(UnityEngine.Sprite, "Baked/" + (name || ""));
                },
                /*CrowdTitan.Art.Baked:static end.*/

                /*CrowdTitan.Art.MakeStar:static start.*/
                MakeStar: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeStar", this ); }

                    var $t;
                    var S = 128;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    var px = System.Array.init(16384, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    var pts = System.Array.init(10, function (){
                        return new UnityEngine.Vector2();
                    }, UnityEngine.Vector2);
                    for (var i = 0; i < 10; i = (i + 1) | 0) {
                        var a = 1.57079637 + i * UnityEngine.Mathf.PI / 5.0;
                        var r = (i % 2 === 0 ? 0.48 : 0.21) * S;
                        pts[i] = new pc.Vec2( 64.0 + Math.cos(a) * r, 64.0 + Math.sin(a) * r - 4.0 );
                    }
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            // 4x4 supersampling for smooth edges
                            var hits = 0;
                            for (var sy = 0; sy < 4; sy = (sy + 1) | 0) {
                                for (var sx = 0; sx < 4; sx = (sx + 1) | 0) {
                                    if (CrowdTitan.Art.Inside(pts, new pc.Vec2( x + (sx + 0.5) / 4.0, y + (sy + 0.5) / 4.0 ))) {
                                        hits = (hits + 1) | 0;
                                    }
                                }
                            }
                            px[((Bridge.Int.mul(y, S) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, ((((Bridge.Int.div(Bridge.Int.mul(hits, 255), 16)) | 0)) & 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ), 100.0);
                },
                /*CrowdTitan.Art.MakeStar:static end.*/

                /*CrowdTitan.Art.Inside:static start.*/
                Inside: function (poly, p) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#Inside", this ); }

                    var c = false;
                    for (var i = 0, j = (poly.length - 1) | 0; i < poly.length; j = Bridge.identity(i, ((i = (i + 1) | 0)))) {
                        if ((poly[i].y > p.y) !== (poly[j].y > p.y) && p.x < (poly[j].x - poly[i].x) * (p.y - poly[i].y) / (poly[j].y - poly[i].y) + poly[i].x) {
                            c = !c;
                        }
                    }
                    return c;
                },
                /*CrowdTitan.Art.Inside:static end.*/

                /*CrowdTitan.Art.MakeVignette:static start.*/
                MakeVignette: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeVignette", this ); }

                    var $t;
                    var S = 128;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    var px = System.Array.init(16384, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var dx = (x + 0.5) / S * 2.0 - 1.0, dy = (y + 0.5) / S * 2.0 - 1.0;
                            var r = Math.sqrt(dx * dx * 0.9 + dy * dy * 1.1);
                            var a = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (r - 0.55) / 0.85)));
                            px[((Bridge.Int.mul(y, S) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, Bridge.Int.clipu8(a * 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ), 100.0);
                },
                /*CrowdTitan.Art.MakeVignette:static end.*/

                /*CrowdTitan.Art.MakeVGradient:static start.*/
                MakeVGradient: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeVGradient", this ); }

                    var $t;
                    var H = 256;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(4, H, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    var px = System.Array.init(1024, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    for (var y = 0; y < H; y = (y + 1) | 0) {
                        var t = y / (255.0);
                        var a = UnityEngine.Mathf.Max(pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (t - 0.55) / 0.45))) * 0.92, pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (0.4 - t) / 0.4))) * 0.88);
                        a = UnityEngine.Mathf.Max(a, 0.28);
                        for (var x = 0; x < 4; x = (x + 1) | 0) {
                            px[((Bridge.Int.mul(y, 4) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, Bridge.Int.clipu8(a * 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, 4, H), new pc.Vec2( 0.5, 0.5 ), 100.0);
                },
                /*CrowdTitan.Art.MakeVGradient:static end.*/

                /*CrowdTitan.Art.MakeRays:static start.*/
                MakeRays: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeRays", this ); }

                    var $t;
                    var S = 256;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t);
                    var px = System.Array.init(65536, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var dx = x + 0.5 - 128.0, dy = y + 0.5 - 128.0;
                            var r = Math.sqrt(dx * dx + dy * dy) / (128.0);
                            var a = Math.atan2(dy, dx);
                            var wedge = pc.math.smoothstep(0.2, 0.55, Math.cos(a * 12.0) * 0.5 + 0.5);
                            var fade = Math.max(0, Math.min(1, 1.0 - r)) * Math.max(0, Math.min(1, r * 4.0));
                            px[((Bridge.Int.mul(y, S) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, Bridge.Int.clipu8(wedge * fade * 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ), 100.0);
                },
                /*CrowdTitan.Art.MakeRays:static end.*/

                /*CrowdTitan.Art.MakeRoundBox:static start.*/
                MakeRoundBox: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeRoundBox", this ); }

                    var $t;
                    var W = 256, H = 96;
                    var R = 44.0;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(W, H, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t.filterMode = UnityEngine.FilterMode.Bilinear, $t);
                    var px = System.Array.init(24576, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    for (var y = 0; y < H; y = (y + 1) | 0) {
                        for (var x = 0; x < W; x = (x + 1) | 0) {
                            var cx = Math.max(R, Math.min(x + 0.5, 212.0)), cy = Math.max(R, Math.min(y + 0.5, 52.0));
                            var dx = x + 0.5 - cx, dy = y + 0.5 - cy;
                            var a = Math.max(0, Math.min(1, R - Math.sqrt(dx * dx + dy * dy) + 0.5));
                            px[((Bridge.Int.mul(y, W) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, Bridge.Int.clipu8(a * 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$1(tex, new UnityEngine.Rect.$ctor1(0, 0, W, H), new pc.Vec2( 0.5, 0.5 ), 100.0);
                },
                /*CrowdTitan.Art.MakeRoundBox:static end.*/

                /*CrowdTitan.Art.MakeCircle:static start.*/
                MakeCircle: function (isRing) {
if ( TRACE ) { TRACE( "CrowdTitan.Art#MakeCircle", this ); }

                    var $t;
                    var S = 128;
                    var tex = ($t = new UnityEngine.Texture2D.$ctor11(S, S, UnityEngine.TextureFormat.RGBA32, false), $t.wrapMode = UnityEngine.TextureWrapMode.Clamp, $t.filterMode = UnityEngine.FilterMode.Bilinear, $t);
                    var px = System.Array.init(16384, function (){
                        return new UnityEngine.Color32();
                    }, UnityEngine.Color32);
                    var r = 64.0;
                    for (var y = 0; y < S; y = (y + 1) | 0) {
                        for (var x = 0; x < S; x = (x + 1) | 0) {
                            var dx = x + 0.5 - r, dy = y + 0.5 - r;
                            var d = Math.sqrt(dx * dx + dy * dy);
                            var a = Math.max(0, Math.min(1, r - 1.0 - d));
                            if (isRing) {
                                a *= Math.max(0, Math.min(1, d - (r - 14.0)));
                            }
                            px[((Bridge.Int.mul(y, S) + x) | 0)] = new UnityEngine.Color32.$ctor1(255, 255, 255, Bridge.Int.clipu8(a * 255));
                        }
                    }
                    tex.SetPixels32$1(px);
                    tex.Apply();
                    return UnityEngine.Sprite.Create$4(tex, new UnityEngine.Rect.$ctor1(0, 0, S, S), new pc.Vec2( 0.5, 0.5 ), 100.0, 0, UnityEngine.SpriteMeshType.FullRect, isRing ? pc.Vec4.ZERO.clone() : new pc.Vec4( 63, 63, 63, 63 ));
                },
                /*CrowdTitan.Art.MakeCircle:static end.*/


            }
        }
    });
    /*CrowdTitan.Art end.*/

    /*CrowdTitan.CharacterSet start.*/
    /**
     * Everything the game needs from the character pack. Made by the editor menu
     "Crowd Titan &gt; Build Character Assets" and loaded from Resources at runtime.
     *
     * @public
     * @class CrowdTitan.CharacterSet
     * @augments UnityEngine.ScriptableObject
     */
    Bridge.define("CrowdTitan.CharacterSet", {
        inherits: [UnityEngine.ScriptableObject],
        statics: {
            methods: {
                /*CrowdTitan.CharacterSet.Load:static start.*/
                Load: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CharacterSet#Load", this ); }

                    return UnityEngine.Resources.Load(CrowdTitan.CharacterSet, "CharacterSet");
                },
                /*CrowdTitan.CharacterSet.Load:static end.*/


            }
        },
        fields: {
            runFrames: null,
            runCycleSeconds: 0,
            unitHeight: 0,
            titanPrefab: null,
            titanController: null,
            titanHeight: 0,
            bossPrefab: null,
            bossController: null,
            bossHeight: 0,
            blue: null,
            red: null,
            titan: null,
            boss: null,
            /**
             * The titan's picture painted gold (for the MEGA titan), or null.
             *
             * @instance
             * @public
             * @memberof CrowdTitan.CharacterSet
             * @type UnityEngine.Texture
             */
            titanGold: null,
            font: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CharacterSet#init", this ); }

                this.runCycleSeconds = 0.7;
                this.unitHeight = 1.9;
                this.titanHeight = 2.2;
                this.bossHeight = 2.0;
            }
        }
    });
    /*CrowdTitan.CharacterSet end.*/

    /*CrowdTitan.CrowdTitanGame start.*/
    /**
     * Crowd Titan: one level. Run through gates, fight a red army, squeeze through a small hole,
     MERGE your crowd into a titan, grow more titans, MEGA MERGE them, and beat the boss.
     Builds the whole level from code.
     Characters come from CharacterSet (made by "Crowd Titan &gt; Build Character Assets").
     *
     * @public
     * @class CrowdTitan.CrowdTitanGame
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("CrowdTitan.CrowdTitanGame", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                RoadHalf: 0,
                Speed: 0,
                Spacing: 0,
                UnitHeight: 0,
                UnitFat: 0,
                MaxUnits: 0,
                StartCount: 0,
                BossFightTime: 0,
                TitanHitEvery: 0,
                BossHeight: 0,
                BK: 0,
                Hole: 0,
                UnitR: 0,
                MaxTitans: 0,
                ChargeTime: 0,
                KickImpact: 0,
                Blue: null,
                Red: null,
                Purple: null,
                Dust: null,
                SquadSlots: null,
                Punches: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#init", this ); }

                    this.Blue = new UnityEngine.Color();
                    this.Red = new UnityEngine.Color();
                    this.Purple = new UnityEngine.Color();
                    this.Dust = new UnityEngine.Color();
                    this.RoadHalf = 4.0;
                    this.Speed = 8.0;
                    this.Spacing = 0.22;
                    this.UnitHeight = 0.58;
                    this.UnitFat = 1.0;
                    this.MaxUnits = 100;
                    this.StartCount = 10;
                    this.BossFightTime = 2.6;
                    this.TitanHitEvery = 0.34;
                    this.BossHeight = 15.0;
                    this.BK = 1.82926834;
                    this.Hole = 0.62;
                    this.UnitR = 0.26;
                    this.MaxTitans = 10;
                    this.ChargeTime = 0.13;
                    this.KickImpact = 0.62;
                    this.Blue = new pc.Color( 0.18, 0.5, 1.0, 1 );
                    this.Red = new pc.Color( 1.0, 0.27, 0.32, 1 );
                    this.Purple = new pc.Color( 0.68, 0.38, 1.0, 1 );
                    this.Dust = new pc.Color( 0.85, 0.82, 0.75, 1 );
                    this.SquadSlots = System.Array.init([
                        new pc.Vec2( 0, 0 ), 
                        new pc.Vec2( -1, 0 ), 
                        new pc.Vec2( 1, 0 ), 
                        new pc.Vec2( -0.5, -1 ), 
                        new pc.Vec2( 0.5, -1 ), 
                        new pc.Vec2( 0, -2 ), 
                        new pc.Vec2( -1, -2 ), 
                        new pc.Vec2( 1, -2 ), 
                        new pc.Vec2( -0.5, -3 ), 
                        new pc.Vec2( 0.5, -3 )
                    ], UnityEngine.Vector2);
                    this.Punches = System.Array.init([
                        "Jab", 
                        "Punch", 
                        "Uppercut"
                    ], System.String);
                }
            },
            methods: {
                /*CrowdTitan.CrowdTitanGame.Shatter:static start.*/
                /**
                 * A wall is drawn as one glued mesh (cheap) until it breaks; then the real bricks appear and fly.
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.CrowdTitanGame
                 * @memberof CrowdTitan.CrowdTitanGame
                 * @param   {CrowdTitan.Merger.Result}             whole     
                 * @param   {System.Collections.Generic.List$1}    bricks
                 * @return  {void}
                 */
                Shatter: function (whole, bricks) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Shatter", this ); }

                    if (whole != null) {
                        whole.Undo();
                    }
                },
                /*CrowdTitan.CrowdTitanGame.Shatter:static end.*/

                /*CrowdTitan.CrowdTitanGame.Prim:static start.*/
                Prim: function (t, parent, pos, scale, m, collider) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Prim", this ); }

                    if (collider === void 0) { collider = false; }
                    var go = UnityEngine.GameObject.CreatePrimitive(t);
                    UnityEngine.Object.Destroy(go.GetComponent(UnityEngine.Collider)); // playable: no physics
                    go.transform.SetParent(parent, false);
                    go.transform.localPosition = pos.$clone();
                    go.transform.localScale = scale.$clone();
                    go.GetComponent(UnityEngine.Renderer).sharedMaterial = m;
                    return go;
                },
                /*CrowdTitan.CrowdTitanGame.Prim:static end.*/

                /*CrowdTitan.CrowdTitanGame.Block:static start.*/
                /**
                 * A box with a stone texture that repeats every "tile" meters (tile 0 = one stone per face).
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.CrowdTitanGame
                 * @memberof CrowdTitan.CrowdTitanGame
                 * @param   {UnityEngine.Transform}     parent      
                 * @param   {UnityEngine.Vector3}       pos         
                 * @param   {UnityEngine.Vector3}       size        
                 * @param   {UnityEngine.Material}      m           
                 * @param   {number}                    tile        
                 * @param   {boolean}                   collider
                 * @return  {UnityEngine.GameObject}
                 */
                Block: function (parent, pos, size, m, tile, collider) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Block", this ); }

                    if (collider === void 0) { collider = false; }
                    var go = new UnityEngine.GameObject.$ctor2("Block");
                    go.transform.SetParent(parent, false);
                    go.transform.localPosition = pos.$clone();
                    go.AddComponent(UnityEngine.MeshFilter).sharedMesh = CrowdTitan.Art.Box(size, tile);
                    go.AddComponent(UnityEngine.MeshRenderer).sharedMaterial = m;
                    // playable: no colliders (bricks fly with our own simple debris code)
                    return go;
                },
                /*CrowdTitan.CrowdTitanGame.Block:static end.*/

                /*CrowdTitan.CrowdTitanGame.GlueGate:static start.*/
                /**
                 * Glue a gate's still parts into a few meshes (cheap to draw), or unglue them so they can move.
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.CrowdTitanGame
                 * @memberof CrowdTitan.CrowdTitanGame
                 * @param   {CrowdTitan.CrowdTitanGame.Gate}    g       
                 * @param   {boolean}                           glue
                 * @return  {void}
                 */
                GlueGate: function (g, glue) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#GlueGate", this ); }

                    for (var s = 0; s < 2; s = (s + 1) | 0) {
                        if (g.glued[s] != null) {
                            g.glued[s].Undo();
                        }
                        g.glued[s] = glue ? CrowdTitan.Merger.Merge(g.panels[s], 0.0, false, g.parts[s]) : null;
                    }
                },
                /*CrowdTitan.CrowdTitanGame.GlueGate:static end.*/

                /*CrowdTitan.CrowdTitanGame.Text3D:static start.*/
                Text3D: function (parent, s, lp, size) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Text3D", this ); }

                    var go = new UnityEngine.GameObject.$ctor2("Label");
                    go.transform.SetParent(parent, false);
                    go.transform.localPosition = lp.$clone();
                    var t = go.AddComponent(TMPro.TextMeshPro);
                    if (UnityEngine.Object.op_Implicit(CrowdTitan.Art.Font)) {
                        t.font = CrowdTitan.Art.Font;
                    }
                    t.text = s;
                    t.fontSize = size;
                    t.fontStyle = UnityEngine.Object.op_Implicit(CrowdTitan.Art.Font) ? TMPro.FontStyles.Normal : TMPro.FontStyles.Bold;
                    t.alignment = TMPro.TextAlignmentOptions.Center;
                    t.enableWordWrapping = false;
                    t.color = new pc.Color( 1, 1, 1, 1 );
                    t.rectTransform$1.sizeDelta = new pc.Vec2( 3.6, 2.0 );
                    t.outlineWidth = 0.22;
                    t.outlineColor = new UnityEngine.Color32.$ctor1(10, 20, 60, 220);
                    return t;
                },
                /*CrowdTitan.CrowdTitanGame.Text3D:static end.*/

                /*CrowdTitan.CrowdTitanGame.SpawnRig:static start.*/
                SpawnRig: function (prefab, ctrl, mat, parent, rs) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SpawnRig", this ); }

                    var $t;
                    var go = UnityEngine.Object.Instantiate(UnityEngine.GameObject, prefab, parent);
                    go.transform.localPosition = pc.Vec3.ZERO.clone();
                    go.transform.localRotation = pc.Quat.IDENTITY.clone();
                    var anim = go.GetComponentInChildren(UnityEngine.Animator);
                    anim.runtimeAnimatorController = ctrl;
                    anim.applyRootMotion = false;
                    rs.v = go.GetComponentsInChildren(UnityEngine.Renderer);
                    $t = Bridge.getEnumerator(rs.v);
                    try {
                        while ($t.moveNext()) {
                            var r = $t.Current;
                            var mats = System.Array.init(r.sharedMaterials.length, null, UnityEngine.Material);
                            for (var i = 0; i < mats.length; i = (i + 1) | 0) {
                                mats[i] = mat;
                            }
                            r.sharedMaterials = mats;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    return anim;
                },
                /*CrowdTitan.CrowdTitanGame.SpawnRig:static end.*/

                /*CrowdTitan.CrowdTitanGame.Cta:static start.*/
                /**
                 * The call to action: open the store page.
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.CrowdTitanGame
                 * @memberof CrowdTitan.CrowdTitanGame
                 * @return  {void}
                 */
                Cta: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Cta", this ); }

                    Luna.Unity.Playable.InstallFullGame();
                },
                /*CrowdTitan.CrowdTitanGame.Cta:static end.*/

                /*CrowdTitan.CrowdTitanGame.Restart:static start.*/
                Restart: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Restart", this ); }

                    UnityEngine.Time.timeScale = 1.0;
                    UnityEngine.SceneManagement.SceneManager.LoadScene$2(UnityEngine.SceneManagement.SceneManager.GetActiveScene().name);
                },
                /*CrowdTitan.CrowdTitanGame.Restart:static end.*/

                /*CrowdTitan.CrowdTitanGame.Fade:static start.*/
                /**
                 * Blend into an animation that starts part-way in. Playable: Luna breaks on CrossFade with a time offset
                 (the rig freezes), so the web build jumps straight to the state with Play instead.
                 *
                 * @static
                 * @private
                 * @this CrowdTitan.CrowdTitanGame
                 * @memberof CrowdTitan.CrowdTitanGame
                 * @param   {UnityEngine.Animator}    a         
                 * @param   {string}                  state     
                 * @param   {number}                  blend     
                 * @param   {number}                  offset
                 * @return  {void}
                 */
                Fade: function (a, state, blend, offset) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Fade", this ); }

                    a.Play$4(state, 0, offset);
                },
                /*CrowdTitan.CrowdTitanGame.Fade:static end.*/

                /*CrowdTitan.CrowdTitanGame.MultText:static start.*/
                MultText: function (m) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#MultText", this ); }

                    return "x" + ((m === Math.floor(m) ? Bridge.toString(Math.round(m)) : Math.floor(m) + "." + (Math.round(m * 10.0) % 10)) || "");
                },
                /*CrowdTitan.CrowdTitanGame.MultText:static end.*/

                /*CrowdTitan.CrowdTitanGame.Offset:static start.*/
                Offset: function (i) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Offset", this ); }

                    var r = CrowdTitan.CrowdTitanGame.Spacing * Math.sqrt(i);
                    var a = i * 2.39996;
                    return new pc.Vec2( r * Math.cos(a), r * Math.sin(a) * 0.85 );
                },
                /*CrowdTitan.CrowdTitanGame.Offset:static end.*/

                /*CrowdTitan.CrowdTitanGame.EaseOutElastic:static start.*/
                EaseOutElastic: function (t) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#EaseOutElastic", this ); }

                    if (t <= 0.0) {
                        return 0.0;
                    }
                    if (t >= 1.0) {
                        return 1.0;
                    }
                    return Math.pow(2.0, -10.0 * t) * Math.sin((t * 10.0 - 0.75) * (2.09439516)) + 1.0;
                },
                /*CrowdTitan.CrowdTitanGame.EaseOutElastic:static end.*/


            }
        },
        fields: {
            characters: null,
            mode: 0,
            phase: 0,
            dist: 0,
            x: 0,
            tx: 0,
            time: 0,
            count: 0,
            displayCount: 0,
            titan: false,
            titanDead: false,
            titanPop: 0,
            introT: 0,
            mt: 0,
            ft: 0,
            endT: 0,
            ts: 0,
            tsTarget: 0,
            shake: 0,
            nextHit: 0,
            clashAcc: 0,
            hitStop: 0,
            fovKick: 0,
            stepT: 0,
            finalT: 0,
            shockT: 0,
            P0: 0,
            H0: 0,
            punchIdx: 0,
            endShown: false,
            adSent: false,
            finalDone: false,
            killDone: false,
            dragging: false,
            dragStartX: 0,
            dragStartTx: 0,
            lastCaption: null,
            loseReason: null,
            units: null,
            reds: null,
            dying: null,
            chargers: null,
            flyers: null,
            cheerT: 0,
            clashT: 0,
            clashPops: 0,
            bonus: null,
            gates: null,
            mob: null,
            wall: null,
            boss: null,
            set: null,
            cam: null,
            camPos: null,
            camRot: null,
            titanTr: null,
            titanAnim: null,
            bossAnim: null,
            titanR: null,
            bossR: null,
            titanEmission: null,
            titanFlash: 0,
            bossFlash: 0,
            mpb: null,
            titanLight: null,
            shock: null,
            ui: null,
            fx: null,
            sfx: null,
            bluePool: null,
            redPool: null,
            debris: null,
            endCardT: 0,
            bossLift: 0,
            kickShift: 0,
            kickLeft: 0,
            bossV: 0,
            bossVy: 0,
            bossY: 0,
            bossPitch: 0,
            bossSpin: 0,
            landT: 0,
            lastMult: 0,
            nextBonus: 0,
            bossFlying: false,
            bossStopped: false,
            bossFrozen: false,
            squad: null,
            tier: 0,
            titanCount: 0,
            unitPower: 0,
            megaScale: 0,
            displayPower: 0,
            megaMerge: false,
            megaMat: null,
            progLen: 0,
            crowdZoom: 0,
            kickDrop: 0,
            titanScaleLock: 0,
            introSmashed: false,
            mobPrevZ: 0,
            nextId: 0,
            all: null,
            rel: null,
            taken: null,
            blueSlots: 0,
            redSlots: 0
        },
        props: {
            Auto: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Auto#get", this ); }

                    return this.mode !== CrowdTitan.GameMode.Play;
                }
            },
            SquadK: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SquadK#get", this ); }

                    return this.tier === 1 && this.titanCount > 1 ? 0.8 : 1.0;
                }
            },
            SquadRows: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SquadRows#get", this ); }

                    return this.tier === 1 ? ((Bridge.Int.div((((this.titanCount + 2) | 0)), 3)) | 0) : 1;
                }
            },
            BaseTitanScale: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BaseTitanScale#get", this ); }

                    return UnityEngine.Mathf.Min(3.3, 0.9 + Math.sqrt(UnityEngine.Mathf.Max(this.count, 1)) * 0.12);
                }
            },
            TitanScale: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#TitanScale#get", this ); }

                    return this.titanScaleLock > 0.0 ? this.titanScaleLock : this.tier === 2 ? this.megaScale : this.BaseTitanScale;
                }
            },
            TitanHeight: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#TitanHeight#get", this ); }

                    return this.TitanScale * 2.35;
                }
            },
            Power: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Power#get", this ); }

                    return this.titan ? Bridge.Int.mul(this.unitPower, this.titanCount) : this.count;
                }
            },
            UnitScale: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UnitScale#get", this ); }

                    return CrowdTitan.CrowdTitanGame.UnitHeight / this.set.unitHeight;
                }
            },
            Frames: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Frames#get", this ); }

                    return this.set.runFrames.length;
                }
            },
            SquadLat: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SquadLat#get", this ); }

                    return this.TitanScale * this.SquadK * 1.15;
                }
            },
            SquadDepth: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SquadDepth#get", this ); }

                    return this.TitanScale * this.SquadK * 1.3;
                }
            },
            BossCenterH: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BossCenterH#get", this ); }

                    return 6.75;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#init", this ); }

                this.camPos = new UnityEngine.Vector3();
                this.camRot = new UnityEngine.Quaternion();
                this.titanEmission = new UnityEngine.Color();
                this.count = 10;
                this.displayCount = 10;
                this.titanPop = 1.0;
                this.ts = 1.0;
                this.tsTarget = 1.0;
                this.shockT = -1.0;
                this.lastCaption = "";
                this.loseReason = "";
                this.units = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Unit)).ctor();
                this.reds = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Unit)).ctor();
                this.dying = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Dying)).ctor();
                this.chargers = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Charger)).ctor();
                this.flyers = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Flyer)).ctor();
                this.cheerT = -10.0;
                this.bonus = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.BonusWall)).ctor();
                this.gates = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Gate)).ctor();
                this.debris = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Debris)).ctor();
                this.landT = -1.0;
                this.lastMult = 1.0;
                this.squad = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Rig)).ctor();
                this.titanCount = 1;
                this.crowdZoom = 0.62;
                this.mobPrevZ = Number.NaN;
                this.nextId = 1000;
                this.all = new (System.Collections.Generic.List$1(CrowdTitan.CrowdTitanGame.Unit)).ctor();
                this.rel = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                this.taken = new (System.Collections.Generic.List$1(System.Boolean)).ctor();
                this.blueSlots = -1;
                this.redSlots = -1;
            }
        },
        methods: {
            /*CrowdTitan.CrowdTitanGame.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Awake", this ); }

                var $t, $t1;
                this.mode = CrowdTitan.GameMode.Play; // playable ad: always played by a person
                UnityEngine.Application.targetFrameRate = 60;
                UnityEngine.Time.timeScale = 1.0;
                UnityEngine.Random.InitState(7);

                this.set = UnityEngine.Object.op_Implicit(this.characters) ? this.characters : CrowdTitan.CharacterSet.Load(); // playable: linked in the scene, so Luna packs it
                if (!UnityEngine.Object.op_Implicit(this.set) || this.set.runFrames == null || this.set.runFrames.length === 0) {
                    UnityEngine.Debug.LogError$2("[Crowd Titan] No CharacterSet. Run the menu: Crowd Titan > Build Character Assets");
                    this.enabled = false;
                    return;
                }
                // playable: Luna can't draw many copies at once (no instancing), so every guy is a pooled object
                this.bluePool = new CrowdTitan.MeshPool("BlueCrowd", this.set.blue, true);
                this.redPool = new CrowdTitan.MeshPool("RedCrowd", this.set.red, true);
                this.mpb = new UnityEngine.MaterialPropertyBlock();

                this.cam = UnityEngine.Camera.main;
                if (!UnityEngine.Object.op_Implicit(this.cam)) {
                    var cgo = ($t = new UnityEngine.GameObject.$ctor2("Main Camera"), $t.tag = "MainCamera", $t);
                    this.cam = cgo.AddComponent(UnityEngine.Camera);
                    cgo.AddComponent(UnityEngine.AudioListener);
                }
                this.cam.farClipPlane = 320.0;

                this.BuildWorld();
                this.BuildLevel();
                this.BuildTitan();
                this.BuildShockwave();

                this.fx = new CrowdTitan.Fx();
                this.sfx = this.gameObject.AddComponent(CrowdTitan.Sfx);
                this.ui = ($t = new CrowdTitan.GameUI(this.cam), $t.PlayerAnchor = Bridge.fn.bind(this, function () {
                    return new pc.Vec3( this.x, this.titan ? this.TitanHeight * this.SquadK * 1.05 : 1.0, this.dist );
                }), $t.OnButton = CrowdTitan.CrowdTitanGame.Cta, $t);
                if (this.Auto) {
                    this.ui.HideProgress();
                }
                this.ui.OnStar = Bridge.fn.bind(this, function (i) {
                    this.sfx.Play(this.sfx.coin, 0.9, 1.0 + i * 0.18);
                });
                this.ui.OnCoinTick = Bridge.fn.bind(this, function () {
                    this.sfx.Tick(1.6);
                });

                this.phase = CrowdTitan.CrowdTitanGame.Phase.Intro;
                this.introT = this.Auto ? -0.35 : 0.0;
                this.SyncUnits(true);
                this.x = (this.tx = 0.0);
                $t = Bridge.getEnumerator(this.units);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        u.slot = u.i;
                        u.pos = this.UnitTarget(u, this.dist);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var i = 0; i < UnityEngine.Mathf.Min(this.mob.n, CrowdTitan.CrowdTitanGame.MaxUnits); i = (i + 1) | 0) {
                    var r = ($t1 = new CrowdTitan.CrowdTitanGame.Unit(), $t1.i = i, $t1.slot = i, $t1.born = -10.0, $t1);
                    r.pos = this.RedTarget(r);
                    this.reds.add(r);
                }

                // dots on the progress bar: gates, red army, wall
                var len = (this.progLen = this.boss.z - 6.5);
                var marks = new (System.Collections.Generic.List$1(CrowdTitan.GameUI.Mark)).ctor();
                $t1 = Bridge.getEnumerator(this.gates);
                try {
                    while ($t1.moveNext()) {
                        var g = $t1.Current;
                        marks.add(new CrowdTitan.GameUI.Mark.$ctor1(g.z / len, new pc.Color( 0.35, 0.7, 1.0, 1 )));
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                marks.add(new CrowdTitan.GameUI.Mark.$ctor1(this.mob.z / len, CrowdTitan.CrowdTitanGame.Red.$clone()));
                marks.add(new CrowdTitan.GameUI.Mark.$ctor1(this.wall.z / len, new pc.Color( 0.7, 0.72, 0.8, 1 )));
                this.ui.SetMilestones(marks);
                this.UpdateCamera(0.0, true);
            },
            /*CrowdTitan.CrowdTitanGame.Awake end.*/

            /*CrowdTitan.CrowdTitanGame.BuildWorld start.*/
            BuildWorld: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildWorld", this ); }

                var $t, $t1, $t2, $t3, $t4;
                // a stone bridge high above a hazy valley
                var haze = new pc.Color( 0.7, 0.83, 0.97, 1 );
                this.cam.clearFlags = UnityEngine.CameraClearFlags.SolidColor;
                this.cam.backgroundColor = haze.$clone();
                UnityEngine.RenderSettings.fog = true;
                UnityEngine.RenderSettings.fogMode = UnityEngine.FogMode.Linear;
                UnityEngine.RenderSettings.fogColor = haze.$clone();
                UnityEngine.RenderSettings.fogStartDistance = 55.0;
                UnityEngine.RenderSettings.fogEndDistance = 190.0;
                UnityEngine.RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
                UnityEngine.RenderSettings.ambientSkyColor = new pc.Color( 0.74, 0.82, 0.96, 1 );
                UnityEngine.RenderSettings.ambientEquatorColor = new pc.Color( 0.62, 0.62, 0.66, 1 );
                UnityEngine.RenderSettings.ambientGroundColor = new pc.Color( 0.4, 0.34, 0.3, 1 );
                // web build: no tone mapping, so the same light looks much brighter; tone it down
                UnityEngine.RenderSettings.ambientSkyColor = ($t = UnityEngine.RenderSettings.ambientSkyColor.$clone(), new pc.Color( $t.r * 0.8, $t.g * 0.8, $t.b * 0.8, $t.a * 0.8 ));
                UnityEngine.RenderSettings.ambientEquatorColor = ($t1 = UnityEngine.RenderSettings.ambientEquatorColor.$clone(), new pc.Color( $t1.r * 0.8, $t1.g * 0.8, $t1.b * 0.8, $t1.a * 0.8 ));
                $t2 = Bridge.getEnumerator(UnityEngine.Object.FindObjectsOfType(UnityEngine.Light));
                try {
                    while ($t2.moveNext()) {
                        var l = $t2.Current;
                        l.transform.rotation = new pc.Quat().setFromEulerAngles_Unity( 46.0, -36.0, 0.0 );
                        l.intensity = 1.2;
                        l.color = new pc.Color( 1.0, 0.92, 0.8, 1 );
                        l.shadowStrength = 0.85;
                    }
                } finally {
                    if (Bridge.is($t2, System.IDisposable)) {
                        $t2.System$IDisposable$Dispose();
                    }
                }
                this.TunePostFx();

                var w = new UnityEngine.GameObject.$ctor2("World").transform;
                var z0 = -20.0, z1 = 210.0, len = 230.0, zc = 95.0;
                var edge = 4.35;
                var paving = CrowdTitan.Art.Stone(new pc.Color( 0.9, 0.87, 0.84, 1 ), "paving", 0.22);
                var brick = CrowdTitan.Art.Stone(new pc.Color( 0.66, 0.6, 0.56, 1 ), "brick", 0.12);
                var brickDark = CrowdTitan.Art.Stone(new pc.Color( 0.5, 0.46, 0.44, 1 ), "brick", 0.1);
                var block = CrowdTitan.Art.Stone(new pc.Color( 0.74, 0.7, 0.66, 1 ), "block", 0.15);

                // the deck you run on, and its brick sides
                CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( 0, -0.8, zc ), new pc.Vec3( 8.3, 1.6, len ), paving, 4.2); // big calm slabs
                $t3 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                try {
                    while ($t3.moveNext()) {
                        var sd = $t3.Current;
                        CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( sd * edge, -1.1, zc ), new pc.Vec3( 0.6, 2.4, len ), brickDark, 2.4);
                        // low wall with battlements
                        CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( sd * edge, 0.28, zc ), new pc.Vec3( 0.55, 0.56, len ), brick, 2.0);
                        for (var z = -19.3; z < z1; z += 1.5) {
                            CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( sd * edge, 0.77, z ), new pc.Vec3( 0.6, 0.42, 0.75 ), block, 0.0);
                        }
                        // towers every 24 m
                        for (var z2 = 6.0; z2 < z1; z2 += 24.0) {
                            CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( sd * (edge + 0.15), 1.3, z2 ), new pc.Vec3( 1.25, 2.6, 1.25 ), brick, 1.2);
                            CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( sd * (edge + 0.15), 2.75, z2 ), new pc.Vec3( 1.55, 0.32, 1.55 ), block, 0.0);
                            CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cube, w, new pc.Vec3( sd * (edge + 0.8), 1.7, z2 ), new pc.Vec3( 0.06, 1.5, 0.8 ), CrowdTitan.Art.Lit(sd < 0 ? new pc.Color( 0.25, 0.5, 1.0, 1 ) : new pc.Color( 1.0, 0.3, 0.32, 1 ), 0.3, 0.15));
                        }
                    }
                } finally {
                    if (Bridge.is($t3, System.IDisposable)) {
                        $t3.System$IDisposable$Dispose();
                    }
                }
                // big piers down into the valley
                for (var z3 = 18.0; z3 < z1; z3 += 32.0) {
                    CrowdTitan.CrowdTitanGame.Block(w, new pc.Vec3( 0, -12.0, z3 ), new pc.Vec3( 7.0, 20.0, 3.0 ), brickDark, 2.4);
                }

                // nothing below the bridge: just sky and soft clouds drifting far down
                var cloud = CrowdTitan.Art.Lit(new pc.Color( 1.0, 1.0, 1.0, 1 ), 0.0);
                var cloudShade = CrowdTitan.Art.Lit(new pc.Color( 0.86, 0.9, 0.98, 1 ), 0.0);
                for (var z4 = -30; z4 < 240; z4 += 7.0) {
                    $t4 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                    try {
                        while ($t4.moveNext()) {
                            var sd1 = $t4.Current;
                            if (UnityEngine.Random.value < 0.25) {
                                continue;
                            }
                            var c = new UnityEngine.GameObject.$ctor2("Cloud").transform;
                            c.SetParent(w, false);
                            c.localPosition = new pc.Vec3( sd1 * UnityEngine.Random.Range$1(6.0, 30.0), UnityEngine.Random.Range$1(-16.0, -9.0), z4 + UnityEngine.Random.Range$1(-3.0, 3.0) );
                            var cs = UnityEngine.Random.Range$1(2.2, 4.5);
                            for (var k = 0; k < 3; k = (k + 1) | 0) {
                                var off = new pc.Vec3( (((k - 1) | 0)) * 1.3 + UnityEngine.Random.Range$1(-0.3, 0.3), UnityEngine.Random.Range$1(-0.2, 0.4), UnityEngine.Random.Range$1(-0.7, 0.7) ).clone().scale( cs );
                                var r = cs * UnityEngine.Random.Range$1(1.15, 1.6);
                                var blob = new UnityEngine.GameObject.$ctor2("Blob");
                                blob.transform.SetParent(c, false);
                                blob.transform.localPosition = off.$clone();
                                blob.transform.localScale = new pc.Vec3( r * 1.3, r * 0.75, r );
                                blob.AddComponent(UnityEngine.MeshFilter).sharedMesh = CrowdTitan.Art.LowSphere;
                                var br = blob.AddComponent(UnityEngine.MeshRenderer);
                                br.sharedMaterial = k === 0 ? cloudShade : cloud;
                                br.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                            }
                        }
                    } finally {
                        if (Bridge.is($t4, System.IDisposable)) {
                            $t4.System$IDisposable$Dispose();
                        }
                    }
                }
                // nothing here moves: glue it into a few big pieces (a few draw calls instead of hundreds)
                CrowdTitan.Merger.Merge(w, 40.0, true);
            },
            /*CrowdTitan.CrowdTitanGame.BuildWorld end.*/

            /*CrowdTitan.CrowdTitanGame.TunePostFx start.*/
            /**
             * Richer colors: film-like tone, soft glow, a cool tint in the shadows, darker corners.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @return  {void}
             */
            TunePostFx: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#TunePostFx", this ); }

                return;
            },
            /*CrowdTitan.CrowdTitanGame.TunePostFx end.*/

            /*CrowdTitan.CrowdTitanGame.BuildLevel start.*/
            BuildLevel: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildLevel", this ); }

                var $t;
                //       z       left option            right option            ad-win  ad-fail
                this.AddGate(16.0, new CrowdTitan.CrowdTitanGame.Opt(43, 5), new CrowdTitan.CrowdTitanGame.Opt(120, 3), 82, 82);
                this.AddGate(30.0, new CrowdTitan.CrowdTitanGame.Opt(120, 4), new CrowdTitan.CrowdTitanGame.Opt(43, 30), 76, 76);
                this.mob = ($t = new CrowdTitan.CrowdTitanGame.Mob(), $t.z = 44.0, $t.n = 40, $t.n0 = 40, $t);
                this.AddGate(56.0, new CrowdTitan.CrowdTitanGame.Opt(77), new CrowdTitan.CrowdTitanGame.Opt(120, 3), 82, 82);
                this.wall = this.BuildWall(68.0);
                this.AddGate(80.0, new CrowdTitan.CrowdTitanGame.Opt(77), new CrowdTitan.CrowdTitanGame.Opt(120, 2), 76, 76);
                // titan gates (tall): grow a group of titans, then MEGA MERGE them
                this.AddGate(93.0, new CrowdTitan.CrowdTitanGame.Opt(43, 1, true), new CrowdTitan.CrowdTitanGame.Opt(120, 3, true), 82, 82, 2.4);
                this.AddGate(106.0, new CrowdTitan.CrowdTitanGame.Opt(43, 2, true), new CrowdTitan.CrowdTitanGame.Opt(120, 2, true), 76, 76, 2.4);
                this.AddGate(119.0, new CrowdTitan.CrowdTitanGame.Opt(71), new CrowdTitan.CrowdTitanGame.Opt(120, 2, true), 76, 82, 2.8);
                this.boss = this.BuildBoss(147.0, 9000);

                // bonus walls: the kicked boss flies through them
                var mults = System.Array.init([
                    1.5, 
                    2.0, 
                    3.0, 
                    5.0, 
                    10.0
                ], System.Single);
                var hps = System.Array.init([
                    300, 
                    400, 
                    450, 
                    550, 
                    1000
                ], System.Int32);
                var cols = System.Array.init([
                    new pc.Color( 0.35, 0.85, 0.45, 1 ), 
                    new pc.Color( 0.25, 0.75, 0.9, 1 ), 
                    new pc.Color( 0.35, 0.5, 1.0, 1 ), 
                    new pc.Color( 0.7, 0.4, 1.0, 1 ), 
                    new pc.Color( 1.0, 0.75, 0.15, 1 )
                ], UnityEngine.Color);
                for (var k = 0; k < mults.length; k = (k + 1) | 0) {
                    var bw = this.BuildBonusWall(this.boss.z + 15.0 + k * 9.0, mults[k], hps[k], cols[k]);
                    bw.root.gameObject.SetActive(false); // appear when the boss fight starts
                    this.bonus.add(bw);
                }

                var arena = new UnityEngine.GameObject.$ctor2("Arena").transform;
                // a red carpet for the fight, inside the bridge walls
                var carpetLen = 23.780489;
                CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cube, arena, new pc.Vec3( 0, 0.01, this.boss.z - 2.74390244 ), new pc.Vec3( 7.7, 0.02, carpetLen ), CrowdTitan.Art.Lit(new pc.Color( 0.95, 0.5, 0.48, 1 ), 0.2));
                CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cube, arena, new pc.Vec3( 0, 0.02, this.boss.z - 2.74390244 ), new pc.Vec3( 6.7, 0.02, carpetLen - 1.0 ), CrowdTitan.Art.Lit(new pc.Color( 0.82, 0.3, 0.34, 1 ), 0.2));
            },
            /*CrowdTitan.CrowdTitanGame.BuildLevel end.*/

            /*CrowdTitan.CrowdTitanGame.AddGate start.*/
            AddGate: function (z, l, r, win, fail, h) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#AddGate", this ); }

                var $t, $t1, $t2;
                if (h === void 0) { h = 1.0; }
                var g = ($t = new CrowdTitan.CrowdTitanGame.Gate(), $t.z = z, $t.L = l, $t.R = r, $t.win = win, $t.fail = fail, $t.h = h, $t);
                g.root = new UnityEngine.GameObject.$ctor2("Gate " + System.Single.format(z)).transform;
                g.root.position = new pc.Vec3( 0, 0, z );
                for (var s = 0; s < 2; s = (s + 1) | 0) {
                    var o = s === 0 ? l : r;
                    var p = new UnityEngine.GameObject.$ctor2(s === 0 ? "Left" : "Right").transform;
                    p.SetParent(g.root, false);
                    p.localPosition = new pc.Vec3( s === 0 ? -2.0 : 2.0, 0, 0 );
                    var c = o.Col.$clone();
                    var deep = pc.Color.lerp( c, new pc.Color( 0.03, 0.06, 0.25, 1 ), 0.5 );
                    g.glass[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cube, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), CrowdTitan.Art.Glass(new pc.Color( deep.r, deep.g, deep.b, 0.72 ))).transform;
                    // chunky sci-fi frame: dark metal posts with glowing rings, glowing caps, a glass tube on top full of light
                    var metal = CrowdTitan.Art.Metal(new pc.Color( 0.14, 0.17, 0.28, 1 ), 0.8, 0.65);
                    var glow = CrowdTitan.Art.Metal(pc.Color.lerp( c, new pc.Color( 1, 1, 1, 1 ), 0.2 ), 0.85, 0.2, 1.6);
                    g.postL[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cylinder, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), metal).transform;
                    g.postR[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cylinder, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), metal).transform;
                    g.capL[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Sphere, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), glow).transform;
                    g.capR[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Sphere, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), glow).transform;
                    g.capL[s].GetComponent(UnityEngine.MeshFilter).sharedMesh = ($t = CrowdTitan.Art.LowSphere, g.capR[s].GetComponent(UnityEngine.MeshFilter).sharedMesh = $t, $t);
                    for (var k = 0; k < 4; k = (k + 1) | 0) {
                        g.rings.set([s, k], CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cylinder, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), glow).transform);
                    }
                    $t1 = Bridge.getEnumerator(System.Array.init([-1.85, 1.85], System.Single));
                    try {
                        while ($t1.moveNext()) {
                            var px = $t1.Current;
                            CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cylinder, p, new pc.Vec3( px, 0.06, 0 ), new pc.Vec3( 0.62, 0.06, 0.62 ), metal);
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    g.bar[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Capsule, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), CrowdTitan.Art.Glass(new pc.Color( 0.85, 0.92, 1.0, 0.35 ))).transform;
                    g.bar[s].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, 90 );
                    g.liquid[s] = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Capsule, p, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), CrowdTitan.Art.Lit(c, 0.9, 1.3)).transform;
                    g.liquid[s].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, 90 );
                    var label = CrowdTitan.CrowdTitanGame.Text3D(p, o.CrowdLabel, pc.Vec3.ZERO.clone(), 17.0);
                    label.lineSpacing = -25.0;
                    g.labels[s] = label;
                    label.outlineWidth = 0.32;
                    label.outlineColor = new UnityEngine.Color32.$ctor1(14, 26, 70, 255); // dark edge so white numbers pop on glass
                    label.fontMaterial.renderQueue = 3100;
                    g.panels[s] = p;
                    $t2 = Bridge.getEnumerator(p);
                    try {
                        while ($t2.moveNext()) {
                            var part = Bridge.cast($t2.Current, UnityEngine.Transform);
                            if (!UnityEngine.Object.op_Implicit(part.GetComponent(TMPro.TextMeshPro))) {
                                g.parts[s].add(part.gameObject);
                            }
                        }
                    } finally {
                        if (Bridge.is($t2, System.IDisposable)) {
                            $t2.System$IDisposable$Dispose();
                        }
                    }
                }
                this.SetGateHeight(g, 1.0);
                CrowdTitan.CrowdTitanGame.GlueGate(g, true);
                this.gates.add(g);
            },
            /*CrowdTitan.CrowdTitanGame.AddGate end.*/

            /*CrowdTitan.CrowdTitanGame.SetGateHeight start.*/
            /**
             * Puts every part of a gate where it belongs for height H (1 = normal gate).
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {CrowdTitan.CrowdTitanGame.Gate}    g    
             * @param   {number}                            H
             * @return  {void}
             */
            SetGateHeight: function (g, H) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SetGateHeight", this ); }

                var $t;
                g.cur = H;
                var th = UnityEngine.Mathf.Max(1.0, H);
                for (var s = 0; s < 2; s = (s + 1) | 0) {
                    if (!UnityEngine.Object.op_Implicit(g.glass[s])) {
                        continue;
                    }
                    var o = s === 0 ? g.L : g.R;
                    var pw = pc.math.lerp(0.3, 0.44, Math.max(0, Math.min(1, (th - 1.0) / 1.4)));
                    var top = 2.4 * H;
                    g.glass[s].localPosition = new pc.Vec3( 0, 1.15 * H, 0 );
                    g.glass[s].localScale = new pc.Vec3( 3.6, 2.1 * H, 0.08 );
                    g.postL[s].localPosition = new pc.Vec3( -1.85, top * 0.5, 0 );
                    g.postL[s].localScale = new pc.Vec3( pw, top * 0.5, pw );
                    g.postR[s].localPosition = new pc.Vec3( 1.85, top * 0.5, 0 );
                    g.postR[s].localScale = new pc.Vec3( pw, top * 0.5, pw );
                    g.capL[s].localPosition = new pc.Vec3( -1.85, top + 0.05, 0 );
                    g.capR[s].localPosition = new pc.Vec3( 1.85, top + 0.05, 0 );
                    g.capL[s].localScale = ($t = new pc.Vec3( 1, 1, 1 ).clone().scale( pw ).clone().scale( 1.45 ), g.capR[s].localScale = $t.$clone(), $t);
                    for (var k = 0; k < 4; k = (k + 1) | 0) {
                        var ry = top * (k % 2 === 0 ? 0.22 : 0.62);
                        g.rings.get([s, k]).localPosition = new pc.Vec3( k < 2 ? -1.85 : 1.85, ry, 0 );
                        g.rings.get([s, k]).localScale = new pc.Vec3( pw * 1.22, 0.05, pw * 1.22 );
                    }
                    var tube = 0.34 * Math.sqrt(th);
                    g.bar[s].localPosition = new pc.Vec3( 0, top, 0 );
                    g.bar[s].localScale = new pc.Vec3( tube, 1.85, tube );
                    g.liquid[s].localPosition = new pc.Vec3( 0, top, 0 );
                    g.liquid[s].localScale = new pc.Vec3( tube * 0.62, 1.72, tube * 0.62 );
                    var label = g.labels[s];
                    var big = g.grown;
                    var fs = big ? (o.t === 71 ? 14.0 : 17.0) * 1.35 : (o.t === 77 || o.t === 71 ? 11.0 : 17.0);
                    label.fontSize = fs;
                    label.text = big ? o.Label : o.CrowdLabel;
                    label.transform$2.localPosition = new pc.Vec3( 0, 1.25 * H, -0.12 );
                    label.rectTransform$1.sizeDelta = new pc.Vec2( 3.6, 2.0 * UnityEngine.Mathf.Max(0.5, H) );
                }
            },
            /*CrowdTitan.CrowdTitanGame.SetGateHeight end.*/

            /*CrowdTitan.CrowdTitanGame.GrowTitanGates start.*/
            /**
             * You became a titan: the titan gates ahead shoot up, one after another.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @return  {void}
             */
            GrowTitanGates: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#GrowTitanGates", this ); }

                var $t;
                var k = 0;
                $t = Bridge.getEnumerator(this.gates);
                try {
                    while ($t.moveNext()) {
                        var g = $t.Current;
                        if (g.h > 1.0 && !g.done && !g.grown) {
                            g.growT = -0.55 - 0.25 * Bridge.identity(k, ((k = (k + 1) | 0)));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.GrowTitanGates end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateGateGrowth start.*/
            UpdateGateGrowth: function (rdt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateGateGrowth", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.gates);
                try {
                    while ($t.moveNext()) {
                        var g = $t.Current;
                        if (g.growT < -50.0 || g.done) {
                            continue;
                        }
                        var before = g.growT;
                        g.growT += rdt;
                        if (g.growT < 0.0) {
                            continue;
                        }
                        if (before < 0.0) {
                            // the moment it starts: switch to the titan text, sparkle, pop sound
                            g.grown = true;
                            CrowdTitan.CrowdTitanGame.GlueGate(g, false); // parts move while it grows
                            for (var s = 0; s < 2; s = (s + 1) | 0) {
                                var o = s === 0 ? g.L : g.R;
                                var c = new pc.Vec3( s === 0 ? -2.0 : 2.0, 1.5, g.z );
                                this.fx.Burst(c.$clone(), o.Col, 30, 8.0, 0.16, 1.8);
                                this.fx.Burst(c.$clone(), new pc.Color( 1, 1, 1, 1 ), 14, 7.0, 0.1, 2.0);
                            }
                            this.sfx.Play(this.sfx.pop, 0.8, 0.7 + 0.12 * (g.h > 2.5 ? 2 : 1));
                        }
                        var k = Math.max(0, Math.min(1, g.growT / 0.75));
                        this.SetGateHeight(g, 1.0 + (g.h - 1.0) * CrowdTitan.CrowdTitanGame.EaseOutElastic(k));
                        if (k >= 1.0) {
                            g.growT = -99.0;
                            CrowdTitan.CrowdTitanGame.GlueGate(g, true);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateGateGrowth end.*/

            /*CrowdTitan.CrowdTitanGame.BuildWall start.*/
            BuildWall: function (z) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildWall", this ); }

                var $t;
                var wl = ($t = new CrowdTitan.CrowdTitanGame.Wall(), $t.z = z, $t.root = new UnityEngine.GameObject.$ctor2("Wall").transform, $t);
                var m1 = CrowdTitan.Art.Stone(new pc.Color( 0.78, 0.76, 0.78, 1 ), "block", 0.15);
                var m2 = CrowdTitan.Art.Stone(new pc.Color( 0.68, 0.66, 0.7, 1 ), "block", 0.15);
                var bw = 0.64, bh = 0.44, bd = 0.5, hole = 0.62;
                for (var row = 0; row < 4; row = (row + 1) | 0) {
                    var offset = (row % 2) * bw * 0.5;
                    for (var x0 = -4.3 - offset; x0 < 4.3; x0 += bw) {
                        var x1 = x0 + bw;
                        if (x0 < hole && x1 > -0.62) {
                            continue;
                        } // the hole
                        var cx = (UnityEngine.Mathf.Max(x0, -4.3) + UnityEngine.Mathf.Min(x1, 4.3)) * 0.5;
                        var w = UnityEngine.Mathf.Min(x1, 4.3) - UnityEngine.Mathf.Max(x0, -4.3);
                        if (w < 0.15) {
                            continue;
                        }
                        var b = CrowdTitan.CrowdTitanGame.Block(wl.root, new pc.Vec3( cx, row * bh + 0.22, z ), new pc.Vec3( w - 0.04, 0.4, bd ), (((row + Bridge.Int.clip32((x0 * 3))) | 0)) % 2 === 0 ? m1 : m2, 0.0, true);
                        wl.bricks.add(b);
                    }
                }
                var stripe = CrowdTitan.Art.Lit(new pc.Color( 1.0, 0.8, 0.1, 1 ), 0.4, 0.3);
                $t = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                try {
                    while ($t.moveNext()) {
                        var s = $t.Current;
                        wl.bricks.add(CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cube, wl.root, new pc.Vec3( s * (0.7), 1.05, z ), new pc.Vec3( 0.16, 2.1, 0.6 ), stripe, true));
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                wl.whole = CrowdTitan.Merger.Merge(wl.root, 0.0, false, wl.bricks);
                var lab = CrowdTitan.CrowdTitanGame.Text3D(wl.root, "SMALL HOLE!", new pc.Vec3( 0, 2.75, z ), 9.0);
                lab.color = new pc.Color( 1.0, 0.9, 0.3, 1 );
                return wl;
            },
            /*CrowdTitan.CrowdTitanGame.BuildWall end.*/

            /*CrowdTitan.CrowdTitanGame.BuildBonusWall start.*/
            BuildBonusWall: function (z, mult, hp, col) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildBonusWall", this ); }

                var $t;
                var bw = ($t = new CrowdTitan.CrowdTitanGame.BonusWall(), $t.z = z, $t.mult = mult, $t.hp = hp, $t.col = col.$clone(), $t.root = new UnityEngine.GameObject.$ctor2("Bonus x" + System.Single.format(mult)).transform, $t);
                var m1 = CrowdTitan.Art.Stone(pc.Color.lerp( col, new pc.Color( 1, 1, 1, 1 ), 0.15 ), "block", 0.3);
                var m2 = CrowdTitan.Art.Stone(pc.Color.lerp( col, new pc.Color( 1, 1, 1, 1 ), 0.4 ), "block", 0.3);
                var w = 0.95, h = 1.0, d = 0.7;
                for (var row = 0; row < 6; row = (row + 1) | 0) {
                    var off = (row % 2) * w * 0.5;
                    for (var x0 = -4.3 - off; x0 < 4.3; x0 += w) {
                        var a = UnityEngine.Mathf.Max(x0, -4.3), b = UnityEngine.Mathf.Min(x0 + w, 4.3);
                        if (b - a < 0.2) {
                            continue;
                        }
                        var br = CrowdTitan.CrowdTitanGame.Block(bw.root, new pc.Vec3( (a + b) * 0.5, row * h + 0.5, z ), new pc.Vec3( b - a - 0.05, 0.95, d ), (((row + Math.round(x0 * 2)) | 0)) % 2 === 0 ? m1 : m2, 0.0, true);
                        bw.bricks.add(br);
                    }
                }
                bw.whole = CrowdTitan.Merger.Merge(bw.root, 0.0, false, bw.bricks);
                var txt = CrowdTitan.CrowdTitanGame.MultText(mult);
                bw.label = CrowdTitan.CrowdTitanGame.Text3D(bw.root, txt, new pc.Vec3( 0, 7.8, z ), 36.0);
                bw.label.rectTransform$1.sizeDelta = new pc.Vec2( 8.0, 4.0 );
                bw.label.outlineWidth = 0.28;
                bw.label.outlineColor = UnityEngine.Color32.op_Implicit$1(pc.Color.lerp( col, new pc.Color( 0, 0, 0, 1 ), 0.55 ));
                bw.label.gameObject.SetActive(false); // shown when the boss gets kicked
                return bw;
            },
            /*CrowdTitan.CrowdTitanGame.BuildBonusWall end.*/

            /*CrowdTitan.CrowdTitanGame.BuildBoss start.*/
            BuildBoss: function (z, hp) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildBoss", this ); }

                var $t;
                var b = ($t = new CrowdTitan.CrowdTitanGame.Boss(), $t.z = z, $t.hp = hp, $t.hp0 = hp, $t);
                b.tr = new UnityEngine.GameObject.$ctor2("Boss").transform;
                b.tr.SetPositionAndRotation(new pc.Vec3( 0, 0, z ), new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 )); // face the player
                this.bossAnim = CrowdTitan.CrowdTitanGame.SpawnRig(this.set.bossPrefab, this.set.bossController, this.set.boss, b.tr, Bridge.ref(this, "bossR"));
                b.tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (CrowdTitan.CrowdTitanGame.BossHeight / this.set.bossHeight) );
                return b;
            },
            /*CrowdTitan.CrowdTitanGame.BuildBoss end.*/

            /*CrowdTitan.CrowdTitanGame.BuildTitan start.*/
            BuildTitan: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildTitan", this ); }

                var $t;
                this.titanTr = new UnityEngine.GameObject.$ctor2("Titan").transform;
                this.titanAnim = CrowdTitan.CrowdTitanGame.SpawnRig(this.set.titanPrefab, this.set.titanController, this.set.titan, this.titanTr, Bridge.ref(this, "titanR"));
                this.titanEmission = this.set.titan.GetColor$1("_EmissionColor");
                this.titanTr.gameObject.SetActive(false);
                this.squad.add(($t = new CrowdTitan.CrowdTitanGame.Rig(), $t.tr = this.titanTr, $t.anim = this.titanAnim, $t.r = this.titanR, $t));
                for (var k = 1; k < CrowdTitan.CrowdTitanGame.MaxTitans; k = (k + 1) | 0) {
                    var tr = new UnityEngine.GameObject.$ctor2("Titan" + k).transform;
                    var rs = { };
                    var a = CrowdTitan.CrowdTitanGame.SpawnRig(this.set.titanPrefab, this.set.titanController, this.set.titan, tr, rs);
                    tr.gameObject.SetActive(false);
                    this.squad.add(($t = new CrowdTitan.CrowdTitanGame.Rig(), $t.tr = tr, $t.anim = a, $t.r = rs.v, $t));
                }
                this.megaMat = ($t = new UnityEngine.Material.$ctor1(this.set.titan), $t.name = "MegaTitan", $t);
                var gold = new pc.Color( 1.0, 0.74, 0.18, 1 );
                if (UnityEngine.Object.op_Implicit(this.set.titanGold)) {
                    this.megaMat.SetTexture$1("_BaseMap", this.set.titanGold); // gold armor, face stays normal
                    gold = new pc.Color( 1, 1, 1, 1 );
                }
                this.megaMat.SetColor$1("_BaseColor", gold);
                if (this.megaMat.HasProperty$1("_Color")) {
                    this.megaMat.SetColor$1("_Color", gold);
                }
                this.megaMat.EnableKeyword("_EMISSION");
                this.megaMat.SetColor$1("_EmissionColor", ($t = new pc.Color( 1.0, 0.55, 0.1, 1 ), new pc.Color( $t.r * 0.55, $t.g * 0.55, $t.b * 0.55, $t.a * 0.55 )));
            },
            /*CrowdTitan.CrowdTitanGame.BuildTitan end.*/

            /*CrowdTitan.CrowdTitanGame.BuildShockwave start.*/
            BuildShockwave: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BuildShockwave", this ); }

                this.shock = CrowdTitan.CrowdTitanGame.Prim(UnityEngine.PrimitiveType.Cylinder, this.transform, pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ), CrowdTitan.Art.Glass(new pc.Color( 1.0, 1.0, 1.0, 0.7 ))).transform;
                this.shock.gameObject.SetActive(false);
            },
            /*CrowdTitan.CrowdTitanGame.BuildShockwave end.*/

            /*CrowdTitan.CrowdTitanGame.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Update", this ); }

                var rdt = UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.05);
                this.ts = pc.math.lerp(this.ts, this.tsTarget, UnityEngine.Mathf.Min(1.0, rdt * 10.0));
                if (this.hitStop > 0.0) {
                    this.hitStop -= rdt;
                    UnityEngine.Time.timeScale = 0.02;
                } else {
                    UnityEngine.Time.timeScale = this.ts;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.deltaTime, 0.05);
                this.time += dt;
                var prevDist = this.dist;

                this.HandleKeys();
                this.Steer(rdt, dt);

                switch (this.phase) {
                    case CrowdTitan.CrowdTitanGame.Phase.Intro: 
                        this.UpdateIntro(rdt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.WaitStart: 
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Run: 
                        this.UpdateRun(dt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Merge: 
                        this.UpdateMerge(rdt, dt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Clash: 
                        this.UpdateClash(dt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Boss: 
                        this.UpdateBoss(dt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Won: 
                        this.UpdateWon(rdt, dt);
                        break;
                    case CrowdTitan.CrowdTitanGame.Phase.Lost: 
                        this.UpdateLost(rdt);
                        break;
                }

                this.UpdateCounter(rdt);
                this.SyncUnits(false);
                this.MoveUnits(rdt, dt, this.dist - prevDist);
                this.UpdateDying(dt);
                this.UpdateChargers(dt);
                this.UpdateFlyers(dt);
                this.AnimateObjects(rdt, dt);
                this.UpdateGateGrowth(rdt);
                this.fx.Update(dt);
                this.UpdateDebris(dt);
                this.UpdateCamera(rdt, false);
                this.UpdateUI(rdt);
                this.Draw();
            },
            /*CrowdTitan.CrowdTitanGame.Update end.*/

            /*CrowdTitan.CrowdTitanGame.HandleKeys start.*/
            HandleKeys: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#HandleKeys", this ); }

                // end card: a tap anywhere opens the store (Luna's uGUI buttons don't fire, so check taps here)
                if (this.endShown) {
                    this.endCardT += UnityEngine.Time.unscaledDeltaTime;
                    if (this.endCardT > 0.5 && UnityEngine.Input.GetMouseButtonDown(0)) {
                        CrowdTitan.CrowdTitanGame.Cta();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.HandleKeys end.*/

            /*CrowdTitan.CrowdTitanGame.Steer start.*/
            Steer: function (rdt, dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Steer", this ); }

                var $t;
                var steering = this.phase === CrowdTitan.CrowdTitanGame.Phase.Run || this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge || this.phase === CrowdTitan.CrowdTitanGame.Phase.Clash || this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart;
                if (this.Auto) {
                    var target = 0.0;
                    $t = Bridge.getEnumerator(this.gates);
                    try {
                        while ($t.moveNext()) {
                            var g = $t.Current;
                            if (g.done) {
                                continue;
                            }
                            if (g.z - this.dist < 13.0) {
                                var c = this.mode === CrowdTitan.GameMode.AdWin ? g.win : g.fail;
                                target = c === 76 ? -2.0 : 2.0;
                            }
                            break;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    this.tx = target;
                } else {
                    {
                        var pressed = UnityEngine.Input.GetMouseButton(0);
                        var px = UnityEngine.Input.mousePosition.x;
                        if (pressed && !this.dragging) {
                            this.dragging = true;
                            this.dragStartX = px;
                            this.dragStartTx = this.tx;
                            if (this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart) {
                                this.StartRun();
                            }
                        } else if (pressed && steering) {
                            this.tx = Math.max(-3.2, Math.min(this.dragStartTx + (px - this.dragStartX) / UnityEngine.Mathf.Max(1, UnityEngine.Screen.width) * 10.0, 3.2));
                        }
                        if (!pressed) {
                            this.dragging = false;
                        }
                    }
                }
                if (steering) {
                    this.x = pc.math.lerp(this.x, this.tx, UnityEngine.Mathf.Min(1.0, dt * 9.0));
                }
            },
            /*CrowdTitan.CrowdTitanGame.Steer end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateIntro start.*/
            UpdateIntro: function (rdt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateIntro", this ); }

                var before = this.introT;
                this.introT += rdt;
                if (before <= 0.0 && this.introT > 0.0) {
                    this.bossAnim.speed = 1.2;
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Smash", 0.05, 0.05);
                    this.sfx.Play(this.sfx.roar, 0.9, 0.9);
                }
                if (!this.introSmashed && this.introT > 0.0) {
                    var st = this.bossAnim.GetCurrentAnimatorStateInfo(0);
                    if (st.IsName("Smash") && st.normalizedTime >= 0.46) {
                        // fists hit the ground: shockwave, dust, shake, and the hook text slams in
                        this.introSmashed = true;
                        var at = new pc.Vec3( 0, 0.1, this.boss.z - 7.31707335 );
                        this.shake = 1.2;
                        this.hitStop = 0.09;
                        this.ui.Flash(0.25);
                        this.shockT = 0.0;
                        this.shock.position = at.$clone();
                        this.fx.Ring(at, CrowdTitan.CrowdTitanGame.Dust, 60, 15.0, 0.28);
                        this.fx.Burst(at.$clone(), CrowdTitan.CrowdTitanGame.Dust, 60, 10.0, 0.26, 0.6);
                        this.fx.Burst(at.$clone().add( pc.Vec3.UP.clone() ), new pc.Color( 1, 1, 1, 1 ), 25, 8.0, 0.14);
                        this.sfx.Play(this.sfx.boom, 1.0, 0.8);
                        this.sfx.Play(this.sfx.smash, 0.8, 0.7);
                        this.ui.BigText("CAN YOU\nBEAT HIM?", 1.9, 300.0);
                    }
                }
                if (this.introSmashed && this.bossAnim.GetCurrentAnimatorStateInfo(0).normalizedTime > 0.85 && this.bossAnim.speed > 1.0) {
                    this.bossAnim.speed = 1.0;
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Idle", 0.25, 0.0);
                }
                if (this.introT >= 2.9) {
                    if (this.Auto) {
                        this.StartRun();
                    } else {
                        this.phase = CrowdTitan.CrowdTitanGame.Phase.WaitStart;
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateIntro end.*/

            /*CrowdTitan.CrowdTitanGame.StartRun start.*/
            StartRun: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#StartRun", this ); }

                this.phase = CrowdTitan.CrowdTitanGame.Phase.Run;
                this.ui.SetHint(false);
                CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Idle", 0.3, 0.0);
            },
            /*CrowdTitan.CrowdTitanGame.StartRun end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateRun start.*/
            UpdateRun: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateRun", this ); }

                var $t;
                this.dist += CrowdTitan.CrowdTitanGame.Speed * dt;

                $t = Bridge.getEnumerator(this.gates);
                try {
                    while ($t.moveNext()) {
                        var g = $t.Current;
                        if (g.done || this.dist < g.z) {
                            continue;
                        }
                        g.done = true;
                        var side = this.x < 0 ? 0 : 1;
                        var o = side === 0 ? g.L : g.R;
                        var panel = g.panels[side];
                        panel.gameObject.SetActive(false);
                        var c = new pc.Vec3( side === 0 ? -2.0 : 2.0, 1.2 * g.cur, g.z );
                        this.fx.Shards(c, 3.6, 2.1 * g.cur, o.Col, g.cur > 1.2 ? 140 : 70);
                        this.fx.Burst(c.$clone(), new pc.Color( 1, 1, 1, 1 ), 20, 7.0, 0.1);
                        this.ui.Float(g.grown ? o.Short : o.CrowdLabel, c.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.6 ).clone().scale( g.cur ) ), new pc.Color( 1, 1, 1, 1 ), 130, 0.7);
                        this.sfx.Play(this.sfx.shatter, 0.8, UnityEngine.Random.Range$1(0.95, 1.1));
                        this.fovKick = 6.0;
                        this.ApplyGate(o);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }

                // the red army runs at you
                if (!this.mob.done && this.mob.z - this.dist < 24.0) {
                    this.mob.z -= 2.5 * dt;
                }
                if (!this.mob.done && this.dist >= this.mob.z - 3.1) {
                    this.phase = CrowdTitan.CrowdTitanGame.Phase.Clash;
                    this.clashAcc = 0.0;
                    this.clashT = 0.0;
                    this.ui.BigText("FIGHT!", 0.8, 250.0);
                    this.mob.n0 = this.mob.n;
                    this.sfx.Play(this.sfx.hit, 0.6, 0.8);
                    return;
                }

                if (!this.wall.done) {
                    if (this.titan && this.dist >= this.wall.z - 0.7 - this.TitanScale * 0.3) {
                        this.SmashWall();
                    } else {
                        if (!this.titan && this.dist > this.wall.z && (this.AllPastWall() || this.dist > this.wall.z + 6.0)) {
                            this.wall.done = true;
                            this.ui.Float("SQUEEZED THROUGH!", pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.Green, 58, 1.2, true);
                            this.sfx.Play(this.sfx.pop, 0.7, 1.2);
                        }
                    }
                    if (!this.titan && Math.abs(this.wall.z - this.dist) < 6.0) {
                        this.x = pc.math.lerp(this.x, 0.0, UnityEngine.Mathf.Min(1.0, dt * 8.0));
                    }
                }

                if (!this.boss.taunted && this.boss.z - this.dist < 32.0) {
                    this.boss.taunted = true;
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Taunt", 0.2, 0.0);
                }

                if (this.titan && !this.titanDead) {
                    this.stepT += dt;
                    if (this.stepT > 0.36) {
                        this.stepT = 0.0;
                        this.shake = UnityEngine.Mathf.Max(this.shake, 0.08 + this.TitanScale * 0.03);
                        this.fx.Burst(new pc.Vec3( this.x + UnityEngine.Random.Range$1(-0.4, 0.4), 0.1, this.dist ), CrowdTitan.CrowdTitanGame.Dust, 10, 4.0, 0.18, 0.5);
                        this.sfx.Play(this.sfx.step, 0.55, UnityEngine.Random.Range$1(0.85, 1.0));
                    }
                }

                var stop = this.titan ? 5.268293 + this.TitanScale : 9.512196;
                if (this.dist >= this.boss.z - stop) {
                    this.StartBoss();
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateRun end.*/

            /*CrowdTitan.CrowdTitanGame.ApplyGate start.*/
            ApplyGate: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#ApplyGate", this ); }

                // titans pass a titan gate: more titans!
                if (this.titan && this.tier === 1 && o.titans) {
                    var before = this.titanCount;
                    this.titanCount = Math.max(1, Math.min(o.t === 43 ? ((this.titanCount + o.v) | 0) : o.t === 120 ? Bridge.Int.mul(this.titanCount, o.v) : this.titanCount, CrowdTitan.CrowdTitanGame.MaxTitans));
                    var add = (this.titanCount - before) | 0;
                    for (var k = before; k < this.titanCount; k = (k + 1) | 0) {
                        this.SpawnSquadRig(k, (((k - before) | 0)) * 0.06);
                    }
                    this.ui.Float("+" + add + ((add === 1 ? " TITAN" : " TITANS") || ""), pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.Green, 92, 1.2, true);
                    this.sfx.Play(this.sfx.pop, 1.0, 0.8);
                    this.sfx.Play(this.sfx.roar, 0.5, 1.3);
                    this.shake = UnityEngine.Mathf.Max(this.shake, 0.5);
                    this.fovKick = 9.0;
                    return;
                }
                if (o.t === 71) {
                    if (this.titan && this.tier === 1) {
                        this.StartMerge(true);
                        return;
                    }
                    if (!this.titan) {
                        this.StartMerge(false);
                        return;
                    }
                    this.ui.Float("ALREADY MEGA!", pc.Vec3.ZERO.clone(), new pc.Color( 1, 1, 1, 1 ), 50, 1.1, true);
                    return;
                }
                if (o.t === 77) {
                    if (this.titan) {
                        this.ui.Float("ALREADY A TITAN", pc.Vec3.ZERO.clone(), new pc.Color( 1, 1, 1, 1 ), 50, 1.1, true);
                        return;
                    }
                    this.StartMerge(false);
                    return;
                }
                var powBefore = this.Power;
                var cBefore = this.count;
                switch (o.t) {
                    case 43: 
                        this.count = (this.count + o.v) | 0;
                        break;
                    case 120: 
                        this.count = Bridge.Int.mul(this.count, o.v);
                        break;
                    case 45: 
                        this.count = UnityEngine.Mathf.Max(0, ((this.count - o.v) | 0));
                        break;
                }
                if (this.titan) {
                    // a crowd gate on a titan: his power changes the same way
                    if (cBefore > 0) {
                        this.unitPower = UnityEngine.Mathf.Max(1, Math.round(this.unitPower * (this.count / cBefore)));
                    }
                    this.titanPop = 0.6;
                    this.titanFlash = 1.0;
                    this.shake = UnityEngine.Mathf.Max(this.shake, 0.2);
                }
                var diff = this.titan ? ((this.Power - powBefore) | 0) : ((this.count - cBefore) | 0);
                this.ui.Float(((diff >= 0 ? "+" : "") || "") + diff, pc.Vec3.ZERO.clone(), diff >= 0 ? CrowdTitan.GameUI.Green.$clone() : CrowdTitan.GameUI.RedText.$clone(), 96, 1.1, true);
                this.sfx.Play(this.sfx.pop, 0.9, diff >= 0 ? 1.0 : 0.7);
            },
            /*CrowdTitan.CrowdTitanGame.ApplyGate end.*/

            /*CrowdTitan.CrowdTitanGame.SpawnSquadRig start.*/
            /**
             * Wake up titan number k: he pops in with a bounce next to the others.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {number}    k        
             * @param   {number}    delay
             * @return  {void}
             */
            SpawnSquadRig: function (k, delay) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SpawnSquadRig", this ); }

                var r = this.squad.getItem(k);
                r.pop = -delay * 1.3;
                r.tr.gameObject.SetActive(true);
                r.tr.position = this.SquadPos(k, 1.0);
                r.tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 0.01 );
                r.anim.speed = 0.75;
                r.anim.Play$4("Run", 0, UnityEngine.Random.value);
                var at = this.SquadPos(k, 1.0).add( pc.Vec3.UP.clone().clone().scale( 1.5 ) );
                this.fx.Burst(at.$clone(), CrowdTitan.CrowdTitanGame.Purple, 40, 9.0, 0.2);
                this.fx.Burst(at.$clone(), new pc.Color( 1, 1, 1, 1 ), 20, 7.0, 0.12);
                this.fx.Ring(new pc.Vec3( at.x, 0.2, at.z ), CrowdTitan.CrowdTitanGame.Purple, 24, 8.0, 0.16);
            },
            /*CrowdTitan.CrowdTitanGame.SpawnSquadRig end.*/

            /*CrowdTitan.CrowdTitanGame.SquadPos start.*/
            /**
             * Where titan k stands in the group. spread: 1 = normal, smaller = squeezed together.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {number}                 k         
             * @param   {number}                 spread
             * @return  {UnityEngine.Vector3}
             */
            SquadPos: function (k, spread) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SquadPos", this ); }

                var sl = CrowdTitan.CrowdTitanGame.SquadSlots[k].$clone();
                var px = Math.max(-3.3, Math.min(this.x + sl.x * this.SquadLat * spread, 3.3));
                return new pc.Vec3( px, 0.0, this.dist + sl.y * this.SquadDepth );
            },
            /*CrowdTitan.CrowdTitanGame.SquadPos end.*/

            /*CrowdTitan.CrowdTitanGame.StartMerge start.*/
            StartMerge: function (mega) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#StartMerge", this ); }

                var $t;
                this.phase = CrowdTitan.CrowdTitanGame.Phase.Merge;
                this.megaMerge = mega;
                this.mt = 0.0;
                this.tsTarget = mega ? 0.3 : 0.22;
                $t = Bridge.getEnumerator(this.units);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        u.mergeOff = new pc.Vec2( u.pos.x - this.x, u.pos.z - this.dist );
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var k = 0; k < this.titanCount; k = (k + 1) | 0) {
                    var p = this.squad.getItem(k).tr.position.$clone();
                    this.squad.getItem(k).mergeOff = new pc.Vec2( p.x - this.x, p.z - this.dist );
                }
                this.sfx.Play(this.sfx.whoosh, 1.0, mega ? 0.8 : 1.0);
                if (mega) {
                    this.sfx.Play(this.sfx.roar, 0.7, 1.1);
                    this.ui.Float("MEGA MERGE!", pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.Gold, 130, 1.4, true);
                } else {
                    this.ui.Float("MERGE!", pc.Vec3.ZERO.clone(), new pc.Color( 0.85, 0.65, 1.0, 1 ), 130, 1.4, true);
                }
            },
            /*CrowdTitan.CrowdTitanGame.StartMerge end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateMerge start.*/
            UpdateMerge: function (rdt, dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateMerge", this ); }

                this.dist += CrowdTitan.CrowdTitanGame.Speed * dt;
                this.mt += rdt;
                if (this.megaMerge && UnityEngine.Random.value < 0.7) {
                    // a golden whirlwind while they merge
                    var a = UnityEngine.Random.value * UnityEngine.Mathf.PI * 2.0;
                    var c = new pc.Vec3( this.x + Math.cos(a) * 3.0, UnityEngine.Random.Range$1(0.5, 6.0), this.dist + Math.sin(a) * 3.0 );
                    this.fx.Burst(c.$clone(), CrowdTitan.GameUI.Gold, 3, 4.0, 0.16, 0.5);
                }
                if (this.mt > (this.megaMerge ? 1.3 : 1.15)) {
                    if (this.megaMerge) {
                        this.BecomeMega();
                    } else {
                        this.BecomeTitan();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateMerge end.*/

            /*CrowdTitan.CrowdTitanGame.BecomeTitan start.*/
            BecomeTitan: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BecomeTitan", this ); }

                this.titan = true;
                this.tier = 1;
                this.titanCount = 1;
                this.unitPower = Bridge.Int.mul(this.count, 3);
                this.units.clear();
                this.titanPop = 0.0;
                this.titanFlash = 1.5;
                this.tsTarget = 1.0;
                this.shake = 0.8;
                this.hitStop = 0.08;
                this.ui.Flash(0.9);
                var c = new pc.Vec3( this.x, 1.2, this.dist );
                this.fx.Burst(c.$clone(), CrowdTitan.CrowdTitanGame.Purple, 90, 11.0, 0.2);
                this.fx.Burst(c.$clone(), new pc.Color( 1, 1, 1, 1 ), 40, 9.0, 0.14);
                this.fx.Ring(new pc.Vec3( this.x, 0.2, this.dist ), new pc.Color( 1, 1, 1, 1 ), 50, 14.0, 0.22);
                this.fx.Ring(new pc.Vec3( this.x, 0.2, this.dist ), CrowdTitan.CrowdTitanGame.Purple, 40, 10.0, 0.18);
                this.shockT = 0.0;
                this.sfx.Play(this.sfx.boom, 1.0);
                this.ui.Float("TITAN  x3 POWER", pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.Gold, 92, 1.8, true);
                this.titanTr.gameObject.SetActive(true);
                CrowdTitan.CrowdTitanGame.Fade(this.titanAnim, "Run", 0.0, 0.0);
                this.titanAnim.speed = 0.75;
                this.phase = CrowdTitan.CrowdTitanGame.Phase.Run;
                this.GrowTitanGates();
            },
            /*CrowdTitan.CrowdTitanGame.BecomeTitan end.*/

            /*CrowdTitan.CrowdTitanGame.BecomeMega start.*/
            BecomeMega: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BecomeMega", this ); }

                var $t;
                var n = this.titanCount;
                this.megaScale = UnityEngine.Mathf.Min(4.2, this.BaseTitanScale * (1.2 + 0.12 * n)); // a bit smaller than the boss, so the kick lands on his belly
                this.unitPower = Bridge.Int.mul(Bridge.Int.mul(this.unitPower, n), 3);
                this.titanCount = 1;
                this.tier = 2;
                this.megaMerge = false;
                for (var k = 1; k < this.squad.Count; k = (k + 1) | 0) {
                    this.squad.getItem(k).tr.gameObject.SetActive(false);
                }
                $t = Bridge.getEnumerator(this.titanR);
                try {
                    while ($t.moveNext()) {
                        var r = $t.Current;
                        var mats = System.Array.init(r.sharedMaterials.length, null, UnityEngine.Material);
                        for (var i = 0; i < mats.length; i = (i + 1) | 0) {
                            mats[i] = this.megaMat;
                        }
                        r.sharedMaterials = mats;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.titanEmission = this.megaMat.GetColor$1("_EmissionColor");
                if (UnityEngine.Object.op_Implicit(this.titanLight)) {
                    this.titanLight.color = new pc.Color( 1.0, 0.75, 0.3, 1 );
                }
                this.titanPop = 0.0;
                this.titanFlash = 2.0;
                this.tsTarget = 1.0;
                this.shake = 1.3;
                this.hitStop = 0.14;
                this.ui.Flash(1.0);
                var c = new pc.Vec3( this.x, 3.0, this.dist );
                this.fx.Burst(c.$clone(), CrowdTitan.GameUI.Gold, 160, 16.0, 0.26);
                this.fx.Burst(c.$clone(), new pc.Color( 1, 1, 1, 1 ), 60, 12.0, 0.16);
                this.fx.Ring(new pc.Vec3( this.x, 0.2, this.dist ), new pc.Color( 1, 1, 1, 1 ), 70, 20.0, 0.3);
                this.fx.Ring(new pc.Vec3( this.x, 0.2, this.dist ), CrowdTitan.GameUI.Gold, 60, 14.0, 0.24);
                this.shockT = 0.0;
                this.sfx.Play(this.sfx.boom, 1.0, 0.75);
                this.sfx.Play(this.sfx.roar, 1.0, 0.8);
                this.ui.BigText("MEGA\nTITAN!", 1.3, 330.0);
                CrowdTitan.CrowdTitanGame.Fade(this.titanAnim, "Run", 0.0, 0.0);
                this.titanAnim.speed = 0.65;
                this.phase = CrowdTitan.CrowdTitanGame.Phase.Run;
            },
            /*CrowdTitan.CrowdTitanGame.BecomeMega end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateClash start.*/
            UpdateClash: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateClash", this ); }

                var $t, $t1;
                this.clashT += dt;
                // the armies stop with a small gap between them; pairs run into the gap and blow up
                var rb = 0.187 * Math.sqrt(UnityEngine.Mathf.Min(this.count, CrowdTitan.CrowdTitanGame.MaxUnits));
                var rr = 0.187 * Math.sqrt(UnityEngine.Mathf.Min(this.mob.n, CrowdTitan.CrowdTitanGame.MaxUnits));
                var meet = this.dist + rb + rr + 0.55; // the two armies run right into each other
                this.mob.z = UnityEngine.Mathf.MoveTowards(this.mob.z, meet, 5.0 * dt);
                this.tsTarget = this.clashT < 0.4 ? 0.55 : 1.0; // tiny slow-mo as they hit
                this.fovKick = UnityEngine.Mathf.Min(this.fovKick, -6.0); // zoom in a bit
                var rate = UnityEngine.Mathf.Max(30.0, this.mob.n0 / 1.2);
                this.clashAcc += rate * dt;
                while (this.clashAcc >= 1.0 && this.mob.n > 0 && this.count > 0) {
                    this.clashAcc -= 1.0;
                    var bp = new pc.Vec3( this.x, 0, this.dist + rb ), rp = new pc.Vec3( 0, 0, this.mob.z - rr );
                    if (this.units.Count > UnityEngine.Mathf.Min(((this.count - 1) | 0), CrowdTitan.CrowdTitanGame.MaxUnits)) {
                        bp = this.KillFront(this.units, false, false);
                    }
                    if (this.reds.Count > 0) {
                        rp = this.KillFront(this.reds, true, false);
                    }
                    this.count = (this.count - 1) | 0;
                    ($t = this.mob).n = ($t.n - 1) | 0;
                    var mid = new pc.Vec3( (bp.x + rp.x) * 0.5 + UnityEngine.Random.Range$1(-0.3, 0.3), 0, (bp.z + rp.z) * 0.5 + UnityEngine.Random.Range$1(-0.15, 0.15) );
                    var delay = UnityEngine.Random.Range$1(0.0, 0.04);
                    this.chargers.add(($t1 = new CrowdTitan.CrowdTitanGame.Charger(), $t1.from = bp.$clone(), $t1.to = mid.$clone().add( new pc.Vec3( 0, 0, -1 ).clone().scale( 0.15 ) ), $t1.t = -delay, $t1.frame = UnityEngine.Random.Range(0, this.Frames), $t1));
                    this.chargers.add(($t1 = new CrowdTitan.CrowdTitanGame.Charger(), $t1.from = rp.$clone(), $t1.to = mid.$clone().add( new pc.Vec3( 0, 0, 1 ).clone().scale( 0.15 ) ), $t1.t = -delay, $t1.red = true, $t1.frame = UnityEngine.Random.Range(0, this.Frames), $t1));
                }
                if (this.count <= 0) {
                    this.tsTarget = 1.0;
                    this.Lose("Your crowd got wiped out!");
                    return;
                }
                if (this.mob.n <= 0) {
                    this.mob.done = true;
                    this.tsTarget = 1.0;
                    this.phase = CrowdTitan.CrowdTitanGame.Phase.Run;
                    this.ui.Float("CLEARED!", pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.Green, 90, 1.1, true);
                    this.cheerT = this.time; // the winners jump for joy
                    this.fx.Confetti(new pc.Vec3( this.x, 2.5, this.dist + 1.0 ), 2.5, 2.0, 40);
                    this.sfx.Play(this.sfx.pop, 0.9, 1.3);
                    this.sfx.Play(this.sfx.coin, 0.6, 1.2);
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateClash end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateChargers start.*/
            UpdateChargers: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateChargers", this ); }

                var $t;
                for (var k = (this.chargers.Count - 1) | 0; k >= 0; k = (k - 1) | 0) {
                    var c = this.chargers.getItem(k).$clone();
                    c.t += dt;
                    if (c.t >= CrowdTitan.CrowdTitanGame.ChargeTime) {
                        this.chargers.removeAt(k);
                        // BONK! both guys get knocked up into the air, back toward their own army
                        var dir = c.red ? 1.0 : -1.0;
                        if (this.flyers.Count < 300) {
                            this.flyers.add(($t = new CrowdTitan.CrowdTitanGame.Flyer(), $t.pos = c.to.$clone(), $t.red = c.red, $t.frame = c.frame, $t.vel = new pc.Vec3( UnityEngine.Random.Range$1(-3.0, 3.0), UnityEngine.Random.Range$1(7.5, 10.5), dir * UnityEngine.Random.Range$1(2.0, 4.0) ), $t.spin = new pc.Vec3( UnityEngine.Random.Range$1(500.0, 900.0) * -dir, UnityEngine.Random.Range$1(-300.0, 300.0), UnityEngine.Random.Range$1(-400.0, 400.0) ), $t.rot = new pc.Quat().setFromEulerAngles_Unity( 0, c.red ? 180 : 0, 0 ), $t.life = UnityEngine.Random.Range$1(0.5, 0.7), $t));
                        }
                        if (!c.red) {
                            continue;
                        } // one impact flash per pair (on the red one)
                        var at = c.to.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.45 ) );
                        this.fx.Burst(at.$clone(), new pc.Color( 1, 1, 1, 1 ), 7, 7.0, 0.11, 1.4);
                        this.fx.Ring(new pc.Vec3( at.x, 0.15, at.z ), new pc.Color( 1, 1, 1, 1 ), 10, 4.5, 0.08);
                        this.shake = UnityEngine.Mathf.Max(this.shake, 0.16);
                        this.clashPops = (this.clashPops + 1) | 0;
                        this.sfx.Play(this.sfx.hit, 0.35, 1.4 + UnityEngine.Random.Range$1(-0.1, 0.1));
                        continue;
                    }
                    this.chargers.setItem(k, c.$clone());
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateChargers end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateFlyers start.*/
            UpdateFlyers: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateFlyers", this ); }

                var $t;
                for (var k = (this.flyers.Count - 1) | 0; k >= 0; k = (k - 1) | 0) {
                    var f = this.flyers.getItem(k).$clone();
                    f.t += dt;
                    f.vel.y -= 22.0 * dt;
                    f.pos = f.pos.$clone().add( f.vel.$clone().clone().scale( dt ) );
                    f.rot = ($t = f.spin.$clone().clone().scale( dt ), new pc.Quat().setFromEulerAngles_Unity( $t.x, $t.y, $t.z )).clone().mul( f.rot );
                    if (f.t >= f.life) {
                        // pop in the air: a puff of team-colored bits
                        this.flyers.removeAt(k);
                        var at = f.pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.3 ) );
                        this.fx.Burst(at.$clone(), f.red ? CrowdTitan.CrowdTitanGame.Red.$clone() : CrowdTitan.CrowdTitanGame.Blue.$clone(), 12, 6.0, 0.13, 1.2);
                        this.fx.Burst(at.$clone(), new pc.Color( 1, 1, 1, 1 ), 3, 4.0, 0.08, 1.2);
                        if (f.red) {
                            this.sfx.Play(this.sfx.pop, 0.4, 0.85 + UnityEngine.Mathf.Min(0.9, this.clashPops * 0.018));
                        }
                        continue;
                    }
                    this.flyers.setItem(k, f.$clone());
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateFlyers end.*/

            /*CrowdTitan.CrowdTitanGame.AllPastWall start.*/
            AllPastWall: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#AllPastWall", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.units);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        if (u.pos.z < this.wall.z + 0.45) {
                            return false;
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                return true;
            },
            /*CrowdTitan.CrowdTitanGame.AllPastWall end.*/

            /*CrowdTitan.CrowdTitanGame.SmashWall start.*/
            SmashWall: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SmashWall", this ); }

                var $t;
                this.wall.done = (this.wall.broken = true, true);
                var lost = (Bridge.Int.div(this.count, 2)) | 0;
                this.count = (this.count - lost) | 0;
                this.unitPower = (this.unitPower - (((Bridge.Int.div(this.unitPower, 2)) | 0))) | 0;
                this.shake = 0.9;
                this.hitStop = 0.1;
                this.ui.Flash(0.5);
                this.titanAnim.Play$4("Hit", 0, 0.0);
                this.sfx.Play(this.sfx.smash, 1.0);
                this.sfx.Play(this.sfx.boom, 0.6, 1.3);
                var center = new pc.Vec3( this.x, 0.6, this.wall.z - 1.2 );
                CrowdTitan.CrowdTitanGame.Shatter(this.wall.whole, this.wall.bricks);
                $t = Bridge.getEnumerator(this.wall.bricks);
                try {
                    while ($t.moveNext()) {
                        var b = $t.Current;
                        this.Explode(b, 22.5, center, 7.0, 0.8, 7.5, 4.0);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.fx.Burst(new pc.Vec3( this.x, 1.0, this.wall.z ), new pc.Color( 0.6, 0.62, 0.7, 1 ), 60, 9.0, 0.2);
                this.ui.Float("TOO BIG!  -50%", pc.Vec3.ZERO.clone(), CrowdTitan.GameUI.RedText, 92, 1.6, true);
                this.StartCoroutine$1(this.BackToRun());
            },
            /*CrowdTitan.CrowdTitanGame.SmashWall end.*/

            /*CrowdTitan.CrowdTitanGame.Explode start.*/
            /**
             * Like Rigidbody.AddExplosionForce: push away from the center, stronger when close, plus some lift.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {UnityEngine.GameObject}    b             
             * @param   {number}                    speed         
             * @param   {UnityEngine.Vector3}       center        
             * @param   {number}                    radius        
             * @param   {number}                    upMod         
             * @param   {number}                    spinAmount    
             * @param   {number}                    life
             * @return  {void}
             */
            Explode: function (b, speed, center, radius, upMod, spinAmount, life) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Explode", this ); }

                var $t;
                var p = b.transform.position.$clone();
                var d = p.$clone().sub( (center.$clone().sub( pc.Vec3.UP.clone().clone().scale( upMod ) )) );
                var k = Math.max(0, Math.min(1, 1.0 - d.length() / radius));
                var v = d.clone().normalize().$clone().clone().scale( speed ).clone().scale( k );
                this.debris.add(($t = new CrowdTitan.CrowdTitanGame.Debris(), $t.tr = b.transform, $t.vel = v.$clone(), $t.spin = UnityEngine.Random.insideUnitSphere.$clone().clone().scale( spinAmount ).clone().scale( 57.0 ), $t.life = life, $t));
            },
            /*CrowdTitan.CrowdTitanGame.Explode end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateDebris start.*/
            UpdateDebris: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateDebris", this ); }

                var $t;
                for (var i = (this.debris.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var d = this.debris.getItem(i);
                    d.life -= dt;
                    if (d.life <= 0.0 || !UnityEngine.Object.op_Implicit(d.tr)) {
                        if (UnityEngine.Object.op_Implicit(d.tr)) {
                            UnityEngine.MonoBehaviour.Destroy(d.tr.gameObject);
                        }
                        this.debris.removeAt(i);
                        continue;
                    }
                    d.vel.y -= 20.0 * dt;
                    var p = d.tr.position.$clone().add( d.vel.$clone().clone().scale( dt ) );
                    if (p.y < 0.2) {
                        p.y = 0.2;
                        if (d.vel.y < 0.0) {
                            d.vel.y *= -0.3;
                        }
                        d.vel.x *= 0.7;
                        d.vel.z *= 0.7;
                        d.spin = d.spin.$clone().clone().scale( 0.7 );
                    }
                    d.tr.position = p.$clone();
                    d.tr.rotation = ($t = d.spin.$clone().clone().scale( dt ), new pc.Quat().setFromEulerAngles_Unity( $t.x, $t.y, $t.z )).clone().mul( d.tr.rotation );
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateDebris end.*/

            /*CrowdTitan.CrowdTitanGame.BackToRun start.*/
            BackToRun: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BackToRun", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(0.5);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Run) {
                                            CrowdTitan.CrowdTitanGame.Fade(this.titanAnim, "Run", 0.15, 0.0);
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*CrowdTitan.CrowdTitanGame.BackToRun end.*/

            /*CrowdTitan.CrowdTitanGame.StartBoss start.*/
            StartBoss: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#StartBoss", this ); }

                var $t;
                this.phase = CrowdTitan.CrowdTitanGame.Phase.Boss;
                this.ft = 0.0;
                $t = Bridge.getEnumerator(this.bonus);
                try {
                    while ($t.moveNext()) {
                        var w = $t.Current;
                        w.root.gameObject.SetActive(true);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (this.titan) {
                    this.titanScaleLock = this.TitanScale;
                }
                this.P0 = this.Power;
                this.H0 = this.boss.hp;
                this.nextHit = 0.204000011;
                this.punchIdx = 0;
                if (this.titan) {
                    this.sfx.Play(this.sfx.roar, 0.7, 1.2);
                    for (var k = 0; k < this.titanCount; k = (k + 1) | 0) {
                        this.squad.getItem(k).anim.speed = 1.9;
                        CrowdTitan.CrowdTitanGame.Fade(this.squad.getItem(k).anim, CrowdTitan.CrowdTitanGame.Punches[k % CrowdTitan.CrowdTitanGame.Punches.length], 0.08, UnityEngine.Random.value * 0.3);
                    }
                }
                CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Idle", 0.2, 0.0);
            },
            /*CrowdTitan.CrowdTitanGame.StartBoss end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateBoss start.*/
            UpdateBoss: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateBoss", this ); }

                this.ft += dt;
                var p = UnityEngine.Mathf.Min(1.0, this.ft / CrowdTitan.CrowdTitanGame.BossFightTime);
                var e = 1.0 - Math.pow(1.0 - p, 2.0);
                var done = UnityEngine.Mathf.Min(this.P0, this.H0) * e;
                this.boss.hp = UnityEngine.Mathf.Max(0, Math.round(this.H0 - done));
                var pw = this.P0 - done;
                if (this.titan) {
                    this.unitPower = UnityEngine.Mathf.Max(0, Math.ceil(pw / this.titanCount));
                } else {
                    this.count = UnityEngine.Mathf.Max(0, Math.ceil(pw));
                }
                if (!this.titan) {
                    this.displayCount = this.count;
                }

                if (this.ft >= this.nextHit && p < 1.0) {
                    this.nextHit += this.titan ? CrowdTitan.CrowdTitanGame.TitanHitEvery : 0.11;
                    var chest = new pc.Vec3( UnityEngine.Random.Range$1(-0.8, 0.8) * CrowdTitan.CrowdTitanGame.BK, this.titan ? 6.6 : 1.4, this.boss.z - 2.92682934 );
                    this.fx.Burst(chest.$clone(), this.titan ? CrowdTitan.GameUI.Gold.$clone() : CrowdTitan.CrowdTitanGame.Blue.$clone(), this.titan ? 30 : 6, this.titan ? 11.0 : 6.0, this.titan ? 0.2 : 0.12);
                    this.boss.flinch = this.titan ? 1.0 : 0.35;
                    this.bossFlash = this.titan ? 1.0 : 0.4;
                    this.shake = UnityEngine.Mathf.Max(this.shake, this.titan ? 0.5 : 0.12);
                    if (this.titan) {
                        this.hitStop = 0.07;
                        this.bossAnim.Play$4("Hit", 0, 0.0);
                        this.punchIdx = (this.punchIdx + 1) | 0;
                        var who = this.squad.getItem(this.punchIdx % this.titanCount);
                        CrowdTitan.CrowdTitanGame.Fade(who.anim, CrowdTitan.CrowdTitanGame.Punches[this.punchIdx % CrowdTitan.CrowdTitanGame.Punches.length], 0.05, 0.0);
                        if (this.titanCount > 1) {
                            CrowdTitan.CrowdTitanGame.Fade(this.squad.getItem((((this.punchIdx + 2) | 0)) % this.titanCount).anim, CrowdTitan.CrowdTitanGame.Punches[(((this.punchIdx + 1) | 0)) % CrowdTitan.CrowdTitanGame.Punches.length], 0.05, 0.0);
                        }
                        this.sfx.Play(this.sfx.hit, 1.0, UnityEngine.Random.Range$1(0.9, 1.1));
                        this.ui.Float("-" + Math.round(UnityEngine.Mathf.Min(this.P0, this.H0) / 8.0), chest.$clone().add( pc.Vec3.UP.clone().clone().scale( 2.5 ).clone().scale( CrowdTitan.CrowdTitanGame.BK ) ), new pc.Color( 1, 1, 1, 1 ), 90, 0.8);
                    } else {
                        this.sfx.Tick(UnityEngine.Random.Range$1(0.9, 1.3));
                    }
                }

                if (p >= 1.0) {
                    if (this.P0 > this.H0) {
                        this.StartFinisher();
                    } else {
                        this.Lose(System.String.format("The boss had only {0} HP left!", [Bridge.box(this.boss.hp, System.Int32)]));
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateBoss end.*/

            /*CrowdTitan.CrowdTitanGame.StartFinisher start.*/
            StartFinisher: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#StartFinisher", this ); }

                this.phase = CrowdTitan.CrowdTitanGame.Phase.Won;
                this.finalT = 0.0;
                this.endT = 0.0;
                this.tsTarget = 0.3;
                this.kickLeft = UnityEngine.Mathf.Max(0, ((this.P0 - this.H0) | 0));
                if (this.titan) {
                    this.titanAnim.speed = 1.1;
                    CrowdTitan.CrowdTitanGame.Fade(this.titanAnim, "Kick", 0.05, 0.0);
                }
                this.sfx.Play(this.sfx.whoosh, 0.8, 1.4);
            },
            /*CrowdTitan.CrowdTitanGame.StartFinisher end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateWon start.*/
            UpdateWon: function (rdt, dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateWon", this ); }

                this.finalT += rdt;
                if (!this.finalDone) {
                    // slide the titan in so the foot lands right on the boss's chest
                    // measure the real kicking foot and the front of the boss's belly (not his arms)
                    // the kick clip jumps; keep the lower foot on the ground so the kick hits the belly, not over his head
                    var lf = this.titanAnim.GetBoneTransform(UnityEngine.HumanBodyBones.LeftFoot);
                    var rf = this.titanAnim.GetBoneTransform(UnityEngine.HumanBodyBones.RightFoot);
                    var bossSpine = this.bossAnim.GetBoneTransform(UnityEngine.HumanBodyBones.Spine);
                    if (this.titan && UnityEngine.Object.op_Implicit(lf) && UnityEngine.Object.op_Implicit(rf) && UnityEngine.Object.op_Implicit(bossSpine)) {
                        // drop him just enough that the kicking foot is at belly height (never lift him up)
                        var footRel = this.KickFoot().y - this.titanTr.position.y;
                        var target = UnityEngine.Mathf.Min(0.0, bossSpine.position.y - footRel);
                        this.kickDrop = UnityEngine.Mathf.MoveTowards(this.kickDrop, target, rdt * 30.0);
                    }
                    var foot = this.KickFoot().z, belly = this.BossBelly();
                    var st = this.titanAnim.GetCurrentAnimatorStateInfo(0);
                    var kicking = st.IsName("Kick") && st.normalizedTime >= 0.3;
                    if (this.titan && kicking) {
                        this.kickShift += (belly + 0.15 - foot) * UnityEngine.Mathf.Min(1.0, rdt * 14.0);
                    }
                    var legOut = st.IsName("Kick") && st.normalizedTime >= 0.5 && foot >= belly - 0.25;
                    if (!this.titan || legOut || this.finalT >= 1.55) {
                        this.Kick();
                    }
                }
                if (this.finalDone) {
                    this.FlyBoss(dt);
                    this.kickDrop = UnityEngine.Mathf.MoveTowards(this.kickDrop, 0.0, rdt * 6.0);
                }
                if (this.finalDone && this.titan && this.titanAnim.speed > 1.2 && this.finalT > 1.22) {
                    this.titanAnim.speed = 1.0;
                    CrowdTitan.CrowdTitanGame.Fade(this.titanAnim, "Victory", 0.25, 0.0);
                }
                if (this.bossStopped) {
                    this.endT += rdt;
                    if (UnityEngine.Random.value < 0.6) {
                        this.fx.Confetti(new pc.Vec3( 0, 16.4634151, this.boss.z - 2.0 ), 7.0, 6.0, 4);
                    }
                    if (this.endT > 1.8) {
                        this.ShowEndOnce(true);
                    }
                }
                if (this.landT >= 0.0 && !this.bossFrozen) {
                    this.landT += rdt;
                    var st1 = this.bossAnim.GetCurrentAnimatorStateInfo(0);
                    if (st1.IsName("Knockdown") && st1.normalizedTime >= 0.44) {
                        this.bossAnim.speed = 0.0; // stay down! (no standing up behind the end card)
                        this.bossFrozen = true;
                    }
                }
                this.AdTimer();
            },
            /*CrowdTitan.CrowdTitanGame.UpdateWon end.*/

            /*CrowdTitan.CrowdTitanGame.Kick start.*/
            Kick: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Kick", this ); }

                var $t;
                this.finalDone = true;
                this.tsTarget = 1.0;
                this.hitStop = 0.16;
                this.boss.hp = 0;
                this.bossFlash = 1.5;
                this.ui.Flash(0.6);
                this.shake = 1.4;
                var chest = this.KickFoot();
                this.fx.Burst(chest.$clone(), CrowdTitan.CrowdTitanGame.Red, 100, 14.0, 0.22);
                this.fx.Burst(chest.$clone(), CrowdTitan.GameUI.Gold, 120, 15.0, 0.2, 2.0);
                this.fx.Ring(new pc.Vec3( 0, 0.2, this.boss.z - 1.0 ), new pc.Color( 1, 1, 1, 1 ), 60, 16.0, 0.25);
                this.shockT = 0.0;
                this.shock.position = new pc.Vec3( 0, 0.05, this.boss.z - 1.0 );
                this.sfx.Play(this.sfx.boom, 1.0);
                this.sfx.Play(this.sfx.hit, 1.0, 0.7);
                this.sfx.Play(this.sfx.whoosh, 0.9, 0.9);
                this.ui.Float("KICK!", chest.$clone().add( pc.Vec3.UP.clone().clone().scale( 3.0 ) ), CrowdTitan.GameUI.Gold, 170, 1.0);
                this.bossAnim.speed = 1.0;
                CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Fly", 0.08, 0.0);
                $t = Bridge.getEnumerator(this.bonus);
                try {
                    while ($t.moveNext()) {
                        var w = $t.Current;
                        w.label.gameObject.SetActive(true);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.bossFlying = true;
                this.bossV = 17.0 + UnityEngine.Mathf.Min(8.0, this.kickLeft * 0.06);
                this.bossVy = 9.0;
                this.bossY = 0.0;
                this.bossLift = 0.0;
            },
            /*CrowdTitan.CrowdTitanGame.Kick end.*/

            /*CrowdTitan.CrowdTitanGame.KickFoot start.*/
            /**
             * The titan's foot that is furthest forward (the kicking one).
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @return  {UnityEngine.Vector3}
             */
            KickFoot: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#KickFoot", this ); }

                var l = this.titanAnim.GetBoneTransform(UnityEngine.HumanBodyBones.LeftFoot);
                var r = this.titanAnim.GetBoneTransform(UnityEngine.HumanBodyBones.RightFoot);
                if (!UnityEngine.Object.op_Implicit(l) || !UnityEngine.Object.op_Implicit(r)) {
                    return this.titanTr.position.$clone().add( new pc.Vec3( 0, 0, 1 ).clone().scale( this.TitanScale ) ).add( pc.Vec3.UP.clone().clone().scale( this.TitanHeight ).clone().scale( 0.5 ) );
                }
                var f = l.position.z > r.position.z ? l : r;
                var toe = this.titanAnim.GetBoneTransform(UnityEngine.Component.op_Equality(f, l) ? UnityEngine.HumanBodyBones.LeftToes : UnityEngine.HumanBodyBones.RightToes);
                return UnityEngine.Object.op_Implicit(toe) ? toe.position.$clone() : f.position.$clone();
            },
            /*CrowdTitan.CrowdTitanGame.KickFoot end.*/

            /*CrowdTitan.CrowdTitanGame.BossBelly start.*/
            /**
             * Where the front of the boss's belly is (z): his spine minus his tummy size.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @return  {number}
             */
            BossBelly: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BossBelly", this ); }

                var sp = this.bossAnim.GetBoneTransform(UnityEngine.HumanBodyBones.Spine);
                if (UnityEngine.Component.op_Equality(sp, null)) {
                    sp = this.bossAnim.GetBoneTransform(UnityEngine.HumanBodyBones.Hips);
                }
                var bodyZ = UnityEngine.Object.op_Implicit(sp) ? sp.position.z : this.boss.z;
                return bodyZ - 2.55;
            },
            /*CrowdTitan.CrowdTitanGame.BossBelly end.*/

            /*CrowdTitan.CrowdTitanGame.FlyBoss start.*/
            FlyBoss: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#FlyBoss", this ); }

                var $t;
                if (this.bossFlying) {
                    this.bossVy -= 22.0 * dt;
                    this.bossY += this.bossVy * dt;
                    if (this.bossY < 0.0) {
                        this.bossY = 0.0;
                        this.bossVy = Math.abs(this.bossVy) * 0.35;
                        if (this.bossVy > 2.0) {
                            this.fx.Burst(new pc.Vec3( 0, 0.2, this.boss.z ), CrowdTitan.CrowdTitanGame.Dust, 25, 6.0, 0.22, 0.5);
                            this.shake = UnityEngine.Mathf.Max(this.shake, 0.4);
                            this.sfx.Play(this.sfx.step, 0.9, 0.7);
                        } else {
                            this.bossVy = 0.0;
                        }
                    }
                    this.bossPitch = UnityEngine.Mathf.MoveTowards(this.bossPitch, 28.0, dt * 140.0);
                    this.bossSpin += dt * 160.0;
                    this.boss.z += this.bossV * dt;

                    // measure the real body: its back edge, and its lowest point
                    var front = -3.40282347E+38, low = 3.40282347E+38;
                    $t = Bridge.getEnumerator(this.bossR);
                    try {
                        while ($t.moveNext()) {
                            var r = $t.Current;
                            var b = r.bounds;
                            front = UnityEngine.Mathf.Max(front, b.max.z);
                            low = UnityEngine.Mathf.Min(low, b.min.y);
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (low < 0.1) {
                        this.bossLift += 0.1 - low;
                    } else {
                        if (low > 0.6) {
                            this.bossLift = UnityEngine.Mathf.Max(0.0, this.bossLift - dt * 3.0);
                        }
                    }
                    if (this.nextBonus < this.bonus.Count) {
                        var w = this.bonus.getItem(this.nextBonus);
                        if (front >= w.z - 0.32) {
                            if (this.kickLeft >= w.hp) {
                                this.BreakBonus(w);
                            } else {
                                this.StopAtWall(w);
                            }
                        }
                    } else {
                        this.bossV = UnityEngine.Mathf.MoveTowards(this.bossV, 0.0, 14.0 * dt);
                        if (this.bossV <= 0.0) {
                            this.Land();
                        }
                    }
                    if (UnityEngine.Random.value < 0.5) {
                        this.fx.Burst(new pc.Vec3( UnityEngine.Random.Range$1(-1.0, 1.0), this.bossY + 2.0, this.boss.z - 1.0 ), new pc.Color( 1, 1, 1, 1 ), 1, 2.0, 0.12, 0.2);
                    }
                } else {
                    this.bossY = UnityEngine.Mathf.MoveTowards(this.bossY, 0.0, dt * 12.0);
                }

                // place the boss: leaning back as he flies, wobbling a bit
                var rot = new pc.Quat().setFromEulerAngles_Unity( this.bossPitch, Math.sin(this.bossSpin * UnityEngine.Mathf.Deg2Rad) * 14.0, Math.sin(this.bossSpin * 0.7 * UnityEngine.Mathf.Deg2Rad) * 10.0 ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 ) );
                if (this.bossStopped) {
                    this.boss.tr.SetPositionAndRotation(new pc.Vec3( 0, 0, this.boss.z ), new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 ));
                } else {
                    this.boss.tr.SetPositionAndRotation(new pc.Vec3( 0, this.bossY + this.bossLift, this.boss.z ), rot);
                }
            },
            /*CrowdTitan.CrowdTitanGame.FlyBoss end.*/

            /*CrowdTitan.CrowdTitanGame.BreakBonus start.*/
            BreakBonus: function (w) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#BreakBonus", this ); }

                var $t;
                w.broken = true;
                this.nextBonus = (this.nextBonus + 1) | 0;
                this.kickLeft -= w.hp;
                this.lastMult = w.mult;
                this.bossV *= 0.9;
                this.bossVy = UnityEngine.Mathf.Max(this.bossVy, 3.5);
                this.hitStop = 0.07;
                this.shake = UnityEngine.Mathf.Max(this.shake, 0.9);
                this.bossFlash = 1.0;
                var c = new pc.Vec3( 0, 1.8, w.z - 0.4 );
                CrowdTitan.CrowdTitanGame.Shatter(w.whole, w.bricks);
                $t = Bridge.getEnumerator(w.bricks);
                try {
                    while ($t.moveNext()) {
                        var b = $t.Current;
                        this.Explode(b, 30.0, new pc.Vec3( 0, 1.4, w.z - 1.8 ), 9.0, 0.7, 8.0, 3.5);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.fx.Burst(c.$clone(), w.col, 70, 12.0, 0.22);
                this.fx.Burst(c.$clone(), new pc.Color( 1, 1, 1, 1 ), 25, 10.0, 0.14);
                w.label.gameObject.SetActive(false);
                this.ui.Float((w.label.text || "") + "!", c.$clone().add( pc.Vec3.UP.clone().clone().scale( 3.4 ) ), pc.Color.lerp( w.col, new pc.Color( 1, 1, 1, 1 ), 0.3 ), 170, 1.0);
                this.sfx.Play(this.sfx.smash, 1.0, 0.9 + this.nextBonus * 0.06);
                this.sfx.Play(this.sfx.coin, 0.8, 1.0 + this.nextBonus * 0.12);
            },
            /*CrowdTitan.CrowdTitanGame.BreakBonus end.*/

            /*CrowdTitan.CrowdTitanGame.StopAtWall start.*/
            StopAtWall: function (w) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#StopAtWall", this ); }

                var $t;
                this.nextBonus = this.bonus.Count;
                this.hitStop = 0.15;
                this.shake = 1.1;
                this.ui.Flash(0.3);
                this.fx.Burst(new pc.Vec3( 0, 2.0, w.z - 0.5 ), CrowdTitan.CrowdTitanGame.Dust, 50, 8.0, 0.22);
                this.fx.Burst(new pc.Vec3( 0, 2.0, w.z - 0.5 ), w.col, 20, 7.0, 0.16);
                this.sfx.Play(this.sfx.boom, 1.0, 0.8);
                // the wall holds, but a few top bricks fall off
                CrowdTitan.CrowdTitanGame.Shatter(w.whole, w.bricks);
                for (var k = 0; k < 4 && k < w.bricks.Count; k = (k + 1) | 0) {
                    var b = w.bricks.getItem(((((w.bricks.Count - 1) | 0) - Bridge.Int.mul(k, 2)) | 0));
                    this.debris.add(($t = new CrowdTitan.CrowdTitanGame.Debris(), $t.tr = b.transform, $t.vel = new pc.Vec3( UnityEngine.Random.Range$1(-1.0, 1.0), 1.0, 1.5 ).clone().scale( 2.0 ), $t.spin = UnityEngine.Random.insideUnitSphere.$clone().clone().scale( 120.0 ), $t.life = 99.0, $t));
                }
                this.boss.z = w.z - 0.7 - 20.25 / this.set.bossHeight; // feet; he falls on his back, head at the wall
                this.Land();
            },
            /*CrowdTitan.CrowdTitanGame.StopAtWall end.*/

            /*CrowdTitan.CrowdTitanGame.Land start.*/
            Land: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Land", this ); }

                if (this.bossStopped) {
                    return;
                }
                this.bossFlying = false;
                this.bossStopped = true;
                this.bossV = 0.0;
                this.bossPitch = 0.0;
                CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Knockdown", 0.1, 0.24);
                this.landT = 0.0;
                this.endT = 0.0;
                var m = CrowdTitan.CrowdTitanGame.MultText(this.lastMult);
                if (this.lastMult > 1.0) {
                    this.ui.Float((m || "") + " BONUS!", new pc.Vec3( 0, 5.0, this.boss.z + 2.0 ), CrowdTitan.GameUI.Gold, 150, 1.8);
                    this.sfx.Play(this.sfx.win, 0.9);
                } else {
                    this.sfx.Play(this.sfx.win, 0.9);
                }
                this.fx.Burst(new pc.Vec3( 0, 0.3, this.boss.z + 3.0 ), CrowdTitan.CrowdTitanGame.Dust, 60, 9.0, 0.24, 0.4);
            },
            /*CrowdTitan.CrowdTitanGame.Land end.*/

            /*CrowdTitan.CrowdTitanGame.Lose start.*/
            Lose: function (why) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Lose", this ); }

                this.phase = CrowdTitan.CrowdTitanGame.Phase.Lost;
                this.endT = 0.0;
                this.loseReason = why;
                var atBoss = Math.abs(this.dist - this.boss.z) < 12.0;
                if (atBoss) {
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Smash", 0.05, 0.0);
                } else {
                    this.KillPlayer();
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Victory", 0.2, 0.0);
                }
            },
            /*CrowdTitan.CrowdTitanGame.Lose end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateLost start.*/
            UpdateLost: function (rdt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateLost", this ); }

                this.endT += rdt;
                if (!this.killDone && this.endT > 0.55) {
                    this.KillPlayer();
                    this.shake = 1.3;
                    this.hitStop = 0.1;
                    this.ui.Flash(0.4);
                    this.sfx.Play(this.sfx.boom, 1.0, 0.7);
                    this.fx.Ring(new pc.Vec3( 0, 0.2, this.boss.z - 3.0 ), CrowdTitan.CrowdTitanGame.Dust, 50, 12.0, 0.25);
                    this.fx.Burst(new pc.Vec3( 0, 0.3, this.boss.z - 3.0 ), CrowdTitan.CrowdTitanGame.Dust, 60, 9.0, 0.25, 0.4);
                }
                if (this.endT > 1.4 && this.bossAnim.GetCurrentAnimatorStateInfo(0).IsName("Smash")) {
                    CrowdTitan.CrowdTitanGame.Fade(this.bossAnim, "Victory", 0.2, 0.0);
                }
                if (this.endT > 2.2) {
                    this.ShowEndOnce(false);
                }
                this.AdTimer();
            },
            /*CrowdTitan.CrowdTitanGame.UpdateLost end.*/

            /*CrowdTitan.CrowdTitanGame.ShowEndOnce start.*/
            ShowEndOnce: function (win) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#ShowEndOnce", this ); }

                var $t;
                if (this.endShown) {
                    return;
                }
                this.endShown = true;
                $t = Bridge.getEnumerator(this.bonus);
                try {
                    while ($t.moveNext()) {
                        var w = $t.Current;
                        w.label.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                var sub = !win ? this.loseReason : this.lastMult > 1.0 ? System.String.format("Boss kicked to the {0} wall!", [CrowdTitan.CrowdTitanGame.MultText(this.lastMult)]) : "The Titan crushed the boss!";
                this.ui.ShowEnd(win, true, sub, win ? 3 : 1, win ? Math.round(50 * this.lastMult) : 25);
                this.endCardT = 0.0;
                Luna.Unity.LifeCycle.GameEnded();
                this.endT = 0.0;
            },
            /*CrowdTitan.CrowdTitanGame.ShowEndOnce end.*/

            /*CrowdTitan.CrowdTitanGame.AdTimer start.*/
            AdTimer: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#AdTimer", this ); }

                if (this.Auto && this.endShown && !this.adSent && this.endT > 3.4) {
                    this.adSent = true;
                    !Bridge.staticEquals(CrowdTitan.GameConfig.AdFinished, null) ? CrowdTitan.GameConfig.AdFinished() : null;
                }
            },
            /*CrowdTitan.CrowdTitanGame.AdTimer end.*/

            /*CrowdTitan.CrowdTitanGame.KillPlayer start.*/
            KillPlayer: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#KillPlayer", this ); }

                var $t, $t1;
                if (this.killDone) {
                    return;
                }
                this.killDone = true;
                this.titanDead = true;
                $t = Bridge.getEnumerator(this.units);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        this.Pop(u.pos.$clone(), false);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (this.titan) {
                    for (var k = 0; k < this.titanCount; k = (k + 1) | 0) {
                        var p = this.squad.getItem(k).tr.position.$clone();
                        this.fx.Burst(p.$clone().add( pc.Vec3.UP.clone().clone().scale( this.TitanHeight ).clone().scale( this.SquadK ).clone().scale( 0.5 ) ), CrowdTitan.CrowdTitanGame.Blue, 70, 10.0, 0.22);
                        this.fx.Burst(p.$clone().add( pc.Vec3.UP.clone().clone().scale( this.TitanHeight ).clone().scale( this.SquadK ).clone().scale( 0.5 ) ), CrowdTitan.CrowdTitanGame.Purple, 30, 8.0, 0.16);
                    }
                }
                this.units.clear();
                this.count = 0;
                this.unitPower = 0;
                this.displayCount = 0;
                this.displayPower = 0;
                $t1 = Bridge.getEnumerator(this.squad);
                try {
                    while ($t1.moveNext()) {
                        var r = $t1.Current;
                        r.tr.gameObject.SetActive(false);
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                this.sfx.Play(this.sfx.lose, 0.9);
            },
            /*CrowdTitan.CrowdTitanGame.KillPlayer end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateCounter start.*/
            UpdateCounter: function (rdt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateCounter", this ); }

                var before = this.displayCount;
                var speed = UnityEngine.Mathf.Max(25.0, Math.abs(this.count - this.displayCount) * 5.0);
                this.displayCount = UnityEngine.Mathf.MoveTowards(this.displayCount, this.count, speed * rdt);
                if (this.titan) {
                    this.displayPower = UnityEngine.Mathf.MoveTowards(this.displayPower, this.Power, UnityEngine.Mathf.Max(60.0, Math.abs(this.Power - this.displayPower) * 5.0) * rdt);
                } else {
                    this.displayPower = this.count;
                }
                if (Math.floor(this.displayCount) > Math.floor(before) && this.phase === CrowdTitan.CrowdTitanGame.Phase.Run) {
                    this.sfx.Tick(0.9 + Math.max(0, Math.min(1, this.displayCount / UnityEngine.Mathf.Max(1, this.count))) * 0.6);
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateCounter end.*/

            /*CrowdTitan.CrowdTitanGame.SyncUnits start.*/
            SyncUnits: function (instant) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SyncUnits", this ); }

                var $t;
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge) {
                    return;
                }
                var want = this.titan || this.titanDead ? 0 : UnityEngine.Mathf.Min(this.count, CrowdTitan.CrowdTitanGame.MaxUnits);
                var add = instant ? 2147483647 : 10;
                var crowdR = CrowdTitan.CrowdTitanGame.Spacing * Math.sqrt(((this.units.Count + 1) | 0));
                while (this.units.Count < want && Bridge.identity(add, ((add = (add - 1) | 0))) > 0) {
                    // new guys pop in at the front of the crowd (where the gate was) and hop into place
                    var u = ($t = new CrowdTitan.CrowdTitanGame.Unit(), $t.i = Bridge.identity(this.nextId, ((this.nextId = (this.nextId + 1) | 0))), $t.slot = this.units.Count, $t.born = instant ? -10.0 : this.time, $t);
                    var a = UnityEngine.Random.insideUnitCircle.$clone().scale( 0.15 );
                    u.pos = new pc.Vec3( Math.max(-3.7, Math.min(this.x + a.x, 3.7)), 0, this.dist + a.y );
                    u.vel = new pc.Vec2( 0.0, this.phase === CrowdTitan.CrowdTitanGame.Phase.Run ? CrowdTitan.CrowdTitanGame.Speed : 0.0 );
                    this.units.add(u);
                }
                while (this.units.Count > want) {
                    this.KillFront(this.units, false, !instant);
                }
                if (!this.mob.done) {
                    var wr = UnityEngine.Mathf.Min(this.mob.n, CrowdTitan.CrowdTitanGame.MaxUnits);
                    while (this.reds.Count > wr) {
                        this.KillFront(this.reds, true, true);
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.SyncUnits end.*/

            /*CrowdTitan.CrowdTitanGame.KillFront start.*/
            /**
             * Removes the guy at the very front (closest to the enemy). The crowd closes the gap by itself.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {System.Collections.Generic.List$1}    list       
             * @param   {boolean}                              red        
             * @param   {boolean}                              effects
             * @return  {UnityEngine.Vector3}
             */
            KillFront: function (list, red, effects) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#KillFront", this ); }

                var k = 0;
                var best = red ? 3.40282347E+38 : -3.40282347E+38;
                for (var j = 0; j < list.Count; j = (j + 1) | 0) {
                    var z = list.getItem(j).pos.z;
                    if (red ? z < best : z > best) {
                        best = z;
                        k = j;
                    }
                }
                var dead = list.getItem(k);
                var last = (list.Count - 1) | 0;
                list.setItem(k, list.getItem(last));
                list.removeAt(last);
                if (effects) {
                    this.Pop(dead.pos.$clone(), red);
                }
                return dead.pos.$clone();
            },
            /*CrowdTitan.CrowdTitanGame.KillFront end.*/

            /*CrowdTitan.CrowdTitanGame.Pop start.*/
            /**
             * A guy pops: squash, a few colored bits and a paint splat on the road.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {UnityEngine.Vector3}    at     
             * @param   {boolean}                red
             * @return  {void}
             */
            Pop: function (at, red) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Pop", this ); }

                var $t;
                at.y = 0.0;
                if (this.dying.Count < 400) {
                    this.dying.add(($t = new CrowdTitan.CrowdTitanGame.Dying(), $t.pos = at.$clone(), $t.red = red, $t.frame = UnityEngine.Random.Range(0, this.Frames), $t));
                }
                this.fx.Burst(at.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.5 ) ), red ? CrowdTitan.CrowdTitanGame.Red.$clone() : CrowdTitan.CrowdTitanGame.Blue.$clone(), 6, 5.5, 0.09, 1.8);
                this.fx.Burst(at.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.5 ) ), new pc.Color( 1, 1, 1, 1 ), 2, 4.0, 0.07, 1.8);
            },
            /*CrowdTitan.CrowdTitanGame.Pop end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateDying start.*/
            UpdateDying: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateDying", this ); }

                for (var k = (this.dying.Count - 1) | 0; k >= 0; k = (k - 1) | 0) {
                    var d = this.dying.getItem(k).$clone();
                    d.t += dt;
                    if (d.t >= 0.2) {
                        this.dying.removeAt(k);
                    } else {
                        this.dying.setItem(k, d.$clone());
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateDying end.*/

            /*CrowdTitan.CrowdTitanGame.UnitTarget start.*/
            UnitTarget: function (u, cz) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UnitTarget", this ); }

                var o = CrowdTitan.CrowdTitanGame.Offset(u.slot);
                return new pc.Vec3( Math.max(-3.85, Math.min(this.x + o.x, 3.85)), 0, cz + o.y );
            },
            /*CrowdTitan.CrowdTitanGame.UnitTarget end.*/

            /*CrowdTitan.CrowdTitanGame.RedTarget start.*/
            RedTarget: function (u) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#RedTarget", this ); }

                var o = CrowdTitan.CrowdTitanGame.Offset(u.slot);
                return new pc.Vec3( o.x * 1.15, 0, this.mob.z - o.y );
            },
            /*CrowdTitan.CrowdTitanGame.RedTarget end.*/

            /*CrowdTitan.CrowdTitanGame.MoveUnits start.*/
            MoveUnits: function (rdt, dt, advance) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#MoveUnits", this ); }

                var $t, $t1, $t2;
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge) {
                    var k = Math.max(0, Math.min(1, this.mt / 1.05));
                    var e = k * k;
                    var ang = e * UnityEngine.Mathf.PI * 4.0;
                    var ca = Math.cos(ang), sa = Math.sin(ang);
                    $t = Bridge.getEnumerator(this.units);
                    try {
                        while ($t.moveNext()) {
                            var u = $t.Current;
                            // whirlwind: spin around the center while pulling in and rising
                            var o = u.mergeOff.$clone().scale( (1.0 - e) );
                            var r = new pc.Vec2( o.x * ca - o.y * sa, o.x * sa + o.y * ca );
                            u.pos = new pc.Vec3( this.x + r.x, e * (1.5 + (u.i % 7) * 0.15), this.dist + r.y );
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    return;
                }
                if (dt < 1E-05) {
                    return;
                }

                var fwd = advance / dt;
                var cz = this.dist;
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Boss && !this.titan) {
                    cz = pc.math.lerp(this.dist, this.boss.z - 6.21951246, UnityEngine.Mathf.Min(1.0, this.ft * 2.0));
                }
                this.Layout(this.units, new pc.Vec2( this.x, cz ), 1.0, fwd, dt, 1.0, Bridge.ref(this, "blueSlots"));

                if (!this.mob.done) {
                    if (isNaN(this.mobPrevZ)) {
                        this.mobPrevZ = this.mob.z;
                    }
                    var mf = (this.mob.z - this.mobPrevZ) / dt;
                    this.mobPrevZ = this.mob.z;
                    this.Layout(this.reds, new pc.Vec2( 0.0, this.mob.z ), 1.15, mf, dt, -1.0, Bridge.ref(this, "redSlots"));
                }

                this.Separate();

                // ticks as the guys pop through the small hole
                if (!this.titan && !this.wall.done) {
                    var passedNow = 0;
                    $t1 = Bridge.getEnumerator(this.units);
                    try {
                        while ($t1.moveNext()) {
                            var u1 = $t1.Current;
                            if (u1.passed || u1.pos.z < this.wall.z) {
                                continue;
                            }
                            u1.passed = true;
                            passedNow = (passedNow + 1) | 0;
                            if (UnityEngine.Random.value < 0.35) {
                                this.fx.Burst(new pc.Vec3( 0, 0.6, this.wall.z + 0.3 ), UnityEngine.Random.value < 0.5 ? new pc.Color( 1, 1, 1, 1 ) : CrowdTitan.CrowdTitanGame.Blue.$clone(), 1, 5.0, 0.08, 1.0);
                            }
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    if (passedNow > 0) {
                        var total = 0;
                        $t2 = Bridge.getEnumerator(this.units);
                        try {
                            while ($t2.moveNext()) {
                                var u2 = $t2.Current;
                                if (u2.passed) {
                                    total = (total + 1) | 0;
                                }
                            }
                        } finally {
                            if (Bridge.is($t2, System.IDisposable)) {
                                $t2.System$IDisposable$Dispose();
                            }
                        }
                        this.sfx.Tick(0.9 + 0.8 * total / UnityEngine.Mathf.Max(1, this.units.Count));
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.MoveUnits end.*/

            /*CrowdTitan.CrowdTitanGame.AssignSlots start.*/
            /**
             * Gives every guy a spot in an even sunflower pattern. Done only when the crowd size changes.
             Outer spots are filled first, each taking the nearest free guy: outside guys stay outside,
             new guys in the middle push everyone out, and nobody runs across the crowd.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {System.Collections.Generic.List$1}    list     
             * @param   {UnityEngine.Vector2}                  c        
             * @param   {number}                               xs       
             * @param   {number}                               zSign
             * @return  {void}
             */
            AssignSlots: function (list, c, xs, zSign) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#AssignSlots", this ); }

                var $t;
                var n = list.Count;
                this.rel.clear();
                this.taken.clear();
                $t = Bridge.getEnumerator(list);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        this.rel.add(new pc.Vec2( (u.pos.x - c.x) / xs, (u.pos.z - c.y) * zSign ));
                        this.taken.add(false);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var k = (n - 1) | 0; k >= 0; k = (k - 1) | 0) {
                    var o = CrowdTitan.CrowdTitanGame.Offset(k);
                    var best = -1;
                    var bd = 3.40282347E+38;
                    for (var j = 0; j < n; j = (j + 1) | 0) {
                        if (this.taken.getItem(j)) {
                            continue;
                        }
                        var d = (this.rel.getItem(j).$clone().sub( o )).lengthSq();
                        if (d < bd) {
                            bd = d;
                            best = j;
                        }
                    }
                    this.taken.setItem(best, true);
                    list.getItem(best).slot = k;
                }
            },
            /*CrowdTitan.CrowdTitanGame.AssignSlots end.*/

            /*CrowdTitan.CrowdTitanGame.Layout start.*/
            /**
             * Each guy springs toward his spot. The spring overshoots a little, so the crowd bounces.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @param   {System.Collections.Generic.List$1}    list         
             * @param   {UnityEngine.Vector2}                  c            
             * @param   {number}                               xs           
             * @param   {number}                               fwd          
             * @param   {number}                               dt           
             * @param   {number}                               zSign        
             * @param   {System.Int32}                         lastCount
             * @return  {void}
             */
            Layout: function (list, c, xs, fwd, dt, zSign, lastCount) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Layout", this ); }

                var $t;
                if (list.Count !== lastCount.v) {
                    this.AssignSlots(list, c, xs, zSign);
                    lastCount.v = list.Count;
                }
                $t = Bridge.getEnumerator(list);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        var o = CrowdTitan.CrowdTitanGame.Offset(u.slot);
                        var t = new pc.Vec2( Math.max(-3.85, Math.min(c.x + o.x * xs, 3.85)), c.y + o.y * zSign );
                        var rv = u.vel.$clone().sub( new pc.Vec2( 0.0, fwd ) );
                        var acc = (t.$clone().sub( new pc.Vec2( u.pos.x, u.pos.z ) )).scale( 150.0 ).sub( rv.$clone().scale( 14.0 ) );
                        u.vel = u.vel.$clone().add( acc.$clone().scale( dt ) );
                        u.pos.x += u.vel.x * dt;
                        u.pos.z += u.vel.y * dt;
                        u.pos.y = 0.0;
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.Layout end.*/

            /*CrowdTitan.CrowdTitanGame.Separate start.*/
            /**
             * Guys push each other apart, so a crowd squeezes and bulges like a real crowd.
             *
             * @instance
             * @private
             * @this CrowdTitan.CrowdTitanGame
             * @memberof CrowdTitan.CrowdTitanGame
             * @return  {void}
             */
            Separate: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Separate", this ); }

                var $t;
                this.all.clear();
                this.all.AddRange(this.units);
                if (!this.mob.done) {
                    this.all.AddRange(this.reds);
                }
                var n = this.all.Count;
                var r2 = 0.0676;
                for (var a = 0; a < n; a = (a + 1) | 0) {
                    var ua = this.all.getItem(a);
                    for (var b = (a + 1) | 0; b < n; b = (b + 1) | 0) {
                        var ub = this.all.getItem(b);
                        var dx = ub.pos.x - ua.pos.x;
                        if (dx > CrowdTitan.CrowdTitanGame.UnitR || dx < -0.26) {
                            continue;
                        }
                        var dz = ub.pos.z - ua.pos.z;
                        if (dz > CrowdTitan.CrowdTitanGame.UnitR || dz < -0.26) {
                            continue;
                        }
                        var d2 = dx * dx + dz * dz;
                        if (d2 >= r2) {
                            continue;
                        }
                        var d = Math.sqrt(d2);
                        if (d < 0.0001) {
                            dx = UnityEngine.Random.Range$1(-1.0, 1.0);
                            dz = UnityEngine.Random.Range$1(-1.0, 1.0);
                            d = Math.sqrt(dx * dx + dz * dz);
                        }
                        var push = (CrowdTitan.CrowdTitanGame.UnitR - d) * 0.3 / d;
                        ua.pos.x -= dx * push;
                        ua.pos.z -= dz * push;
                        ub.pos.x += dx * push;
                        ub.pos.z += dz * push;
                    }
                }
                $t = Bridge.getEnumerator(this.all);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        u.pos.x = Math.max(-3.85, Math.min(u.pos.x, 3.85));
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.Separate end.*/

            /*CrowdTitan.CrowdTitanGame.AnimateObjects start.*/
            AnimateObjects: function (rdt, dt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#AnimateObjects", this ); }

                var $t, $t1, $t2, $t3, $t4;
                // titan
                if (this.titan && !this.titanDead) {
                    this.titanPop = UnityEngine.Mathf.Min(1.0, this.titanPop + rdt * 1.3);
                    this.squad.getItem(0).pop = this.titanPop;
                    var mk = this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge && this.megaMerge ? Math.max(0, Math.min(1, this.mt / 1.25)) : 0.0;
                    for (var k = 0; k < this.titanCount; k = (k + 1) | 0) {
                        var rg = this.squad.getItem(k);
                        if (k > 0) {
                            rg.pop = UnityEngine.Mathf.Min(1.0, rg.pop + rdt * 1.3);
                        }
                        var pop = CrowdTitan.CrowdTitanGame.EaseOutElastic(UnityEngine.Mathf.Max(0.0, rg.pop));
                        var s = this.TitanHeight * this.SquadK / this.set.titanHeight * pop;
                        var lunge = 0.0;
                        if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Boss) {
                            lunge = Math.pow(Math.abs(Math.sin(this.ft * UnityEngine.Mathf.PI / CrowdTitan.CrowdTitanGame.TitanHitEvery + k * 1.3)), 3.0) * 1.2;
                        }
                        // squeeze the group together while it goes through a gate
                        var basePos = this.SquadPos(k, 1.0);
                        var squeeze = 0.0;
                        $t = Bridge.getEnumerator(this.gates);
                        try {
                            while ($t.moveNext()) {
                                var g = $t.Current;
                                squeeze = UnityEngine.Mathf.Max(squeeze, UnityEngine.Mathf.Exp(-(g.z - basePos.z) * (g.z - basePos.z) / 5.0));
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                        var pos = this.SquadPos(k, 1.0 - 0.6 * squeeze);
                        pos.z += lunge + (k === 0 ? this.kickShift : 0.0);
                        if (k === 0) {
                            pos.y += this.kickDrop;
                        }
                        var rot = new pc.Quat().setFromEulerAngles_Unity( 0, (this.tx - this.x) * 10.0, 0 );
                        if (mk > 0.0) {
                            // MEGA MERGE: everyone spirals into the leader, spinning and shrinking
                            var e = mk * mk;
                            var a = mk * 540.0 * UnityEngine.Mathf.Deg2Rad;
                            var off = new pc.Vec2( rg.mergeOff.x * Math.cos(a) - rg.mergeOff.y * Math.sin(a), rg.mergeOff.x * Math.sin(a) + rg.mergeOff.y * Math.cos(a) ).scale( (1.0 - e) );
                            pos = new pc.Vec3( this.x + off.x, Math.sin(mk * UnityEngine.Mathf.PI) * 1.5, this.dist + off.y );
                            rot = new pc.Quat().setFromEulerAngles_Unity( 0, mk * 900.0 + k * 70.0, 0 );
                            s *= 1.0 - 0.55 * e;
                        }
                        rg.tr.position = pos.$clone();
                        rg.tr.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( UnityEngine.Mathf.Max(0.01, s) );
                        rg.tr.rotation = rot.$clone();
                    }
                    if (UnityEngine.Object.op_Implicit(this.titanLight)) {
                        this.titanLight.intensity = (this.tier === 2 ? 4.0 : 2.5) + Math.sin(this.time * 5.0) * 0.6;
                        this.titanLight.range = 2.5 * this.TitanScale;
                    }
                }
                this.titanFlash = UnityEngine.Mathf.MoveTowards(this.titanFlash, 0.0, rdt * 4.0);
                for (var k1 = 0; k1 < this.squad.Count; k1 = (k1 + 1) | 0) {
                    if (this.squad.getItem(k1).tr.gameObject.activeSelf) {
                        var f = this.titanFlash + (k1 > 0 ? UnityEngine.Mathf.Max(0.0, 1.0 - this.squad.getItem(k1).pop) * 1.5 : 0.0);
                        this.SetEmission(this.squad.getItem(k1).r, ($t2 = ($t1 = new pc.Color( 1, 1, 1, 1 ), new pc.Color( $t1.r * f, $t1.g * f, $t1.b * f, $t1.a * f )), new pc.Color( this.titanEmission.r + $t2.r, this.titanEmission.g + $t2.g, this.titanEmission.b + $t2.b, this.titanEmission.a + $t2.a )));
                    }
                }

                // boss
                this.boss.flinch = UnityEngine.Mathf.MoveTowards(this.boss.flinch, 0.0, dt * 5.0);
                this.bossFlash = UnityEngine.Mathf.MoveTowards(this.bossFlash, 0.0, rdt * 5.0);
                this.SetEmission(this.bossR, ($t4 = ($t3 = new pc.Color( 1, 1, 1, 1 ), new pc.Color( $t3.r * this.bossFlash, $t3.g * this.bossFlash, $t3.b * this.bossFlash, $t3.a * this.bossFlash )), new pc.Color( $t4.r * 1.2, $t4.g * 1.2, $t4.b * 1.2, $t4.a * 1.2 )));
                var bs = new pc.Vec3( 1, 1, 1 ).clone().scale( (CrowdTitan.CrowdTitanGame.BossHeight / this.set.bossHeight) );
                bs.x *= 1.0 + this.boss.flinch * 0.05;
                bs.z *= 1.0 + this.boss.flinch * 0.05;
                bs.y *= 1.0 - this.boss.flinch * 0.06;
                this.boss.tr.localScale = bs.$clone();

                // shockwave ring on the ground
                if (this.shockT >= 0.0) {
                    this.shockT += rdt;
                    var k2 = this.shockT / 0.6;
                    if (k2 >= 1.0) {
                        this.shockT = -1.0;
                        this.shock.gameObject.SetActive(false);
                    } else {
                        this.shock.gameObject.SetActive(true);
                        if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Run || this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge) {
                            this.shock.position = new pc.Vec3( this.x, 0.05, this.dist );
                        }
                        var r = pc.math.lerp(1.0, 16.0, 1.0 - Math.pow(1.0 - k2, 3.0));
                        this.shock.localScale = new pc.Vec3( r, 0.01, r );
                        var rend = this.shock.GetComponent(UnityEngine.Renderer);
                        rend.GetPropertyBlock(this.mpb);
                        this.mpb.SetColor$1("_BaseColor", new pc.Color( 1.0, 1.0, 1.0, 0.6 * (1.0 - k2) ));
                        rend.SetPropertyBlock(this.mpb);
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.AnimateObjects end.*/

            /*CrowdTitan.CrowdTitanGame.SetEmission start.*/
            SetEmission: function (rs, c) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#SetEmission", this ); }

                var $t;
                $t = Bridge.getEnumerator(rs);
                try {
                    while ($t.moveNext()) {
                        var r = $t.Current;
                        r.GetPropertyBlock(this.mpb);
                        this.mpb.SetColor$1("_EmissionColor", c);
                        r.SetPropertyBlock(this.mpb);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*CrowdTitan.CrowdTitanGame.SetEmission end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateCamera start.*/
            UpdateCamera: function (rdt, snap) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateCamera", this ); }

                var pos = new UnityEngine.Vector3(), look = new UnityEngine.Vector3();
                var px = this.x * 0.3;
                var ts2 = this.titan && !this.titanDead ? this.TitanScale * this.SquadK + (((this.SquadRows - 1) | 0)) * 0.9 : 0.0;
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Boss || this.phase === CrowdTitan.CrowdTitanGame.Phase.Won || this.phase === CrowdTitan.CrowdTitanGame.Phase.Lost) {
                    // a 3/4 view from the side, so a giant titan never hides the boss
                    var kb = UnityEngine.Mathf.Max(CrowdTitan.CrowdTitanGame.BK, this.titan ? this.TitanScale / 2.6 : 0.0);
                    pos = new pc.Vec3( 4.6 * kb, 7.6 * kb, this.boss.z - 13.5 * kb );
                    look = new pc.Vec3( 0, 4.0 * kb, this.boss.z - 3.5 * kb );
                    if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Won && !this.finalDone) {
                        // final-kick camera: low and close from the side
                        var kk = UnityEngine.Mathf.Max(CrowdTitan.CrowdTitanGame.BK, this.TitanScale / 2.6);
                        pos = new pc.Vec3( 8.0 * kk, 4.0 * kk, this.boss.z - 7.5 * kk );
                        look = new pc.Vec3( 0, 3.6 * kk, this.boss.z - 3.0 * kk );
                    } else if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Won) {
                        // follow the flying boss from the side, so the walls break toward the camera
                        var lift = this.bossStopped ? UnityEngine.Mathf.Min(1.0, this.endT) : 0.0;
                        pos = new pc.Vec3( (7.5 - lift * 1.5) * CrowdTitan.CrowdTitanGame.BK, (6.5 + lift * 1.5) * CrowdTitan.CrowdTitanGame.BK, this.boss.z - 16.4634151 );
                        look = new pc.Vec3( 0, 4.02439, this.boss.z + (this.bossStopped ? 4.0 : 3.0) * CrowdTitan.CrowdTitanGame.BK );
                    }
                } else {
                    // a small crowd gets a close camera; it pulls back as the crowd grows
                    var want = this.titan ? 1.0 : pc.math.lerp(0.62, 1.0, Math.max(0, Math.min(1, (Math.sqrt(UnityEngine.Mathf.Max(1, this.units.Count)) - 3.0) / 8.0)));
                    this.crowdZoom = snap ? want : UnityEngine.Mathf.MoveTowards(this.crowdZoom, want, rdt * 0.6);
                    pos = new pc.Vec3( px, 6.9 * this.crowdZoom + ts2 * 1.1, this.dist - 6.6 * this.crowdZoom - ts2 * 1.2 );
                    look = new pc.Vec3( px, 0.6 + ts2 * 0.5, this.dist + 5.5 * this.crowdZoom );
                }
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge) {
                    // orbit around the whirlwind
                    var k = pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, this.mt / 1.1)));
                    var big = this.megaMerge ? 1.0 + this.TitanScale * 1.1 : 1.0;
                    var center = new pc.Vec3( this.x, this.megaMerge ? this.TitanHeight * 0.45 : 1.0, this.dist );
                    var off = new pc.Quat().setFromEulerAngles_Unity( 0, 38.0 * k, 0 ).transformVector( new pc.Vec3( 0, 3.6, -5.2 ) ).clone().scale( big );
                    pos = new pc.Vec3().lerp( pos, center.$clone().add( off ), Math.max(0, Math.min(1, this.mt * 3.0)) );
                    look = new pc.Vec3().lerp( look, center, Math.max(0, Math.min(1, this.mt * 3.0)) );
                }

                var rot = new pc.Quat().lookRotation( look.$clone().sub( pos ), pc.Vec3.UP );
                if (this.phase === CrowdTitan.CrowdTitanGame.Phase.Intro || this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart) {
                    var push = Math.max(0, Math.min(1, this.introT / 0.8));
                    // low and close, in front of the last gate, looking up at the giant
                    var iPos = new pc.Vec3( 0, 3.0 + push * 0.6, this.boss.z - 15.0 + push * 3.0 );
                    var iRot = new pc.Quat().lookRotation( new pc.Vec3( 0, 6.8, this.boss.z ).sub( iPos ), pc.Vec3.UP );
                    var b = this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart ? 1.0 : pc.math.smoothstep(0.0, 1.0, Math.max(0, Math.min(1, (this.introT - 1.5) / 1.3)));
                    this.camPos = new pc.Vec3().lerp( iPos, pos, b ).add( pc.Vec3.UP.clone().clone().scale( Math.sin(b * UnityEngine.Mathf.PI) ).clone().scale( 9.0 ) ); // arc up, over the gates
                    this.camRot = new pc.Quat().slerpUnclamped( iRot, rot, pc.math.clamp( b, 0, 1 ) );
                } else if (snap) {
                    this.camPos = pos.$clone();
                    this.camRot = rot.$clone();
                } else {
                    var speed = this.phase === CrowdTitan.CrowdTitanGame.Phase.Won ? (this.bossFlying ? 9.0 : 7.0) : 4.5;
                    var k1 = 1.0 - UnityEngine.Mathf.Exp(-rdt * speed);
                    this.camPos = new pc.Vec3().lerp( this.camPos, pos, k1 );
                    this.camRot = new pc.Quat().slerpUnclamped( this.camRot, rot, pc.math.clamp( k1, 0, 1 ) );
                }
                var sh = this.shake > 0.001 ? UnityEngine.Random.insideUnitSphere.$clone().clone().scale( this.shake ).clone().scale( 0.35 ) : pc.Vec3.ZERO.clone();
                this.cam.transform.SetPositionAndRotation(this.camPos.$clone().add( sh ), this.camRot);
                this.shake = UnityEngine.Mathf.MoveTowards(this.shake, 0.0, rdt * 2.4);

                // keep the road the same width on any screen shape (portrait phone or wide editor)
                var hFov = 56.0;
                var v = 2.0 * Math.atan(Math.tan(0.488692135) / this.cam.aspect) * UnityEngine.Mathf.Rad2Deg;
                this.fovKick = UnityEngine.Mathf.MoveTowards(this.fovKick, 0.0, rdt * 20.0);
                this.cam.fieldOfView = Math.max(40.0, Math.min(v, 82.0)) + this.fovKick;
            },
            /*CrowdTitan.CrowdTitanGame.UpdateCamera end.*/

            /*CrowdTitan.CrowdTitanGame.UpdateUI start.*/
            UpdateUI: function (rdt) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#UpdateUI", this ); }

                this.ui.Update(rdt);
                this.ui.SetProgress(this.dist / this.progLen);

                var alive = !this.titanDead && this.phase !== CrowdTitan.CrowdTitanGame.Phase.Merge && !this.endShown;
                var shown = Math.round(this.displayCount);
                var crowdR = CrowdTitan.CrowdTitanGame.Spacing * Math.sqrt(UnityEngine.Mathf.Max(1, this.units.Count));
                var clash = this.phase === CrowdTitan.CrowdTitanGame.Phase.Clash;
                this.ui.SetPill(this.ui.crowdPill, alive && !this.titan && this.units.Count > 0, new pc.Vec3( this.x, clash ? 0.2 : 1.05, clash ? this.dist - crowdR * 1.1 : this.dist + crowdR * 0.3 ), Bridge.toString(shown), clash ? 0 : 50, shown);
                var pw = Math.round(this.displayPower);
                this.ui.SetPill(this.ui.titanPill, alive && this.titan, new pc.Vec3( this.x, this.TitanHeight * this.SquadK * 1.08, this.dist ), pw + " POWER", 40, pw);
                var mobR = CrowdTitan.CrowdTitanGame.Spacing * Math.sqrt(UnityEngine.Mathf.Max(1, this.mob.n));
                this.ui.SetPill(this.ui.mobPill, !this.mob.done && this.mob.z - this.dist < 30.0, new pc.Vec3( 0, 1.05, this.mob.z + mobR * 0.9 + 0.4 ), Bridge.toString(this.mob.n), 70, this.mob.n);
                var bossVis = this.boss.z - this.dist < 45.0 && !(this.phase === CrowdTitan.CrowdTitanGame.Phase.Won && this.finalDone) && !this.endShown;
                this.ui.SetBoss(bossVis, new pc.Vec3( 0, 15.8, this.boss.z ), this.boss.hp, this.boss.hp0);

                var handOn = this.Auto && (this.phase === CrowdTitan.CrowdTitanGame.Phase.Run || this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge || this.phase === CrowdTitan.CrowdTitanGame.Phase.Clash);
                if (!this.Auto && this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart) {
                    handOn = true;
                    this.tx = Math.sin(this.time * 3.0) * 1.6; // show the drag motion
                    this.x = this.tx;
                }
                this.ui.SetHand(handOn, new pc.Vec3( this.x, 0.0, this.dist - (this.Auto ? 2.4 : 0.6) )); // playable: on the crowd (lower was off-screen)
                this.ui.SetHint(!this.Auto && this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart);

                var cap = this.Caption();
                if (!Bridge.referenceEquals(cap, this.lastCaption)) {
                    this.lastCaption = cap;
                    this.ui.SetCaption(cap);
                }
            },
            /*CrowdTitan.CrowdTitanGame.UpdateUI end.*/

            /*CrowdTitan.CrowdTitanGame.Caption start.*/
            Caption: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Caption", this ); }

                switch (this.phase) {
                    case CrowdTitan.CrowdTitanGame.Phase.Intro: 
                        return "";
                    case CrowdTitan.CrowdTitanGame.Phase.WaitStart: 
                        return "";
                    case CrowdTitan.CrowdTitanGame.Phase.Won: 
                        return this.endShown ? "" : (this.finalDone ? (this.bossStopped ? "TITAN WINS!" : "") : "FINAL KICK!");
                    case CrowdTitan.CrowdTitanGame.Phase.Lost: 
                        return "";
                    case CrowdTitan.CrowdTitanGame.Phase.Boss: 
                        return !this.titan ? "TINY GUYS ARE TOO WEAK..." : this.tier === 2 ? "MEGA TITAN = 3X POWER!" : this.titanCount > 1 ? this.titanCount + " TITANS... ENOUGH?" : "1 TITAN = 3X POWER!";
                    case CrowdTitan.CrowdTitanGame.Phase.Merge: 
                        return "";
                }
                if (this.dist < 11.0) {
                    return "PICK THE BEST GATES!";
                }
                if (!this.mob.done && this.dist > this.mob.z - 13.0) {
                    return "RED ARMY!";
                }
                var g3 = this.gates.getItem(2);
                if (!g3.done && this.dist > g3.z - 11.0) {
                    return "MERGE NOW... OR WAIT?";
                }
                if (!this.wall.done && this.dist > this.wall.z - 9.0) {
                    return this.titan ? "UH OH... SMALL HOLE!" : "SMALL HOLE! STAY SMALL!";
                }
                var g4 = this.gates.getItem(3);
                if (!g4.done && this.dist > g4.z - 11.0) {
                    return this.titan ? "" : "NOW... MERGE!";
                }
                var g7 = this.gates.getItem(6);
                if (this.titan && this.tier === 1 && !g7.done && this.dist > g7.z - 12.0) {
                    return "MEGA MERGE... OR MORE?";
                }
                if (this.titan && this.tier === 1 && this.dist > this.gates.getItem(4).z - 12.0 && !this.gates.getItem(5).done) {
                    return "MORE TITANS!";
                }
                if (this.tier === 2) {
                    return "MEGA TITAN!";
                }
                return "";
            },
            /*CrowdTitan.CrowdTitanGame.Caption end.*/

            /*CrowdTitan.CrowdTitanGame.Draw start.*/
            Draw: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame#Draw", this ); }

                var $t, $t1, $t2, $t3, $t4, $t5, $t6, $t7, $t8, $t9, $t10, $t11, $t12;
                var n = this.Frames;
                this.bluePool.Begin();
                this.redPool.Begin();
                var s = this.UnitScale;
                var running = !(this.phase === CrowdTitan.CrowdTitanGame.Phase.Intro || this.phase === CrowdTitan.CrowdTitanGame.Phase.WaitStart);
                var cyc = this.time / this.set.runCycleSeconds;
                var lean = new pc.Quat().setFromEulerAngles_Unity( 0, Math.max(-25.0, Math.min((this.tx - this.x) * 12.0, 25.0)), 0 );
                var fat = new pc.Vec3( CrowdTitan.CrowdTitanGame.UnitFat, 1.0, CrowdTitan.CrowdTitanGame.UnitFat );
                var squeezing = !this.titan && !this.wall.broken && Math.abs(this.dist - this.wall.z) < 9.0;
                var crowdHalf = UnityEngine.Mathf.Max(CrowdTitan.CrowdTitanGame.Hole, 0.17 * Math.sqrt(UnityEngine.Mathf.Max(1, this.units.Count)));
                var holeK = (0.420000017) / crowdHalf;
                $t = Bridge.getEnumerator(this.units);
                try {
                    while ($t.moveNext()) {
                        var u = $t.Current;
                        var f = running ? Bridge.Int.clip32((($t1 = cyc + u.i * 0.618, $t1 - Math.floor($t1 / 1.0) * 1.0) * n)) % n : (Bridge.Int.mul(u.i, 5)) % n;
                        // new guys pop up with a little hop
                        var grow = Math.max(0, Math.min(1, (this.time - u.born) / 0.35));
                        var pop = grow < 1.0 ? CrowdTitan.CrowdTitanGame.EaseOutElastic(grow) : 1.0;
                        var hop = grow < 1.0 ? Math.sin(grow * UnityEngine.Mathf.PI) * 0.45 : 0.0;
                        var rot = this.phase === CrowdTitan.CrowdTitanGame.Phase.Merge ? new pc.Quat().setFromEulerAngles_Unity( 0, this.mt * 900.0 + u.i * 37.0, 0 ) : lean.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, Math.max(-35.0, Math.min(u.vel.x * 6.0, 35.0)), 0 ) );
                        var ct = this.time - this.cheerT - (u.i % 7) * 0.025;
                        if (ct > 0.0 && ct < 0.8) {
                            hop += Math.abs(Math.sin(ct * UnityEngine.Mathf.PI / 0.4)) * 0.4 * (1.0 - ct / 0.8);
                        }
                        var pos = u.pos.$clone().add( pc.Vec3.UP.clone().clone().scale( hop ) );
                        var sc = fat.$clone().clone().scale( (s * pop) );
                        if (squeezing) {
                            // toothpaste: near the wall the crowd gets thin and long, guys get skinny and tall
                            var d = u.pos.z - this.wall.z;
                            var w = UnityEngine.Mathf.Exp(-d * d / 1.7);
                            if (w > 0.01) {
                                pos.x = pc.math.lerp(this.x, 0.0, w) + (u.pos.x - this.x) * pc.math.lerp(1.0, holeK, w);
                                pos.z = this.wall.z + d * (1.0 + 1.3 * w);
                                // after the hole they bounce back out wide
                                var after = d > 0.0 ? UnityEngine.Mathf.Exp(-(d - 1.2) * (d - 1.2) / 0.5) : 0.0;
                                sc.x *= pc.math.lerp(1.0, 0.55, w) * (1.0 + 0.35 * after);
                                sc.z *= pc.math.lerp(1.0, 0.7, w);
                                sc.y *= pc.math.lerp(1.0, 1.3, w) * (1.0 - 0.15 * after);
                            }
                        }
                        this.bluePool.Add(($t2 = this.set.runFrames)[f], pos, rot, sc);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (!this.mob.done) {
                    var back = new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 );
                    var mobRun = this.mob.z - this.dist < 24.0;
                    $t3 = Bridge.getEnumerator(this.reds);
                    try {
                        while ($t3.moveNext()) {
                            var r = $t3.Current;
                            var f1 = mobRun ? Bridge.Int.clip32((($t4 = cyc + r.i * 0.618, $t4 - Math.floor($t4 / 1.0) * 1.0) * n)) % n : (Bridge.Int.mul(r.i, 5)) % n;
                            this.redPool.Add(($t5 = this.set.runFrames)[f1], r.pos, back.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, -Math.max(-35.0, Math.min(r.vel.x * 6.0, 35.0)), 0 ) ), fat.$clone().clone().scale( s ));
                        }
                    } finally {
                        if (Bridge.is($t3, System.IDisposable)) {
                            $t3.System$IDisposable$Dispose();
                        }
                    }
                }
                // popping guys: squash flat and wide, then gone
                // chargers: lean forward and dash into the gap with a little hop
                $t6 = Bridge.getEnumerator(this.chargers);
                try {
                    while ($t6.moveNext()) {
                        var c = $t6.Current.$clone();
                        var k = Math.max(0, Math.min(1, c.t / CrowdTitan.CrowdTitanGame.ChargeTime));
                        var p = new pc.Vec3().lerp( c.from, c.to, k * k ).add( pc.Vec3.UP.clone().clone().scale( Math.sin(k * UnityEngine.Mathf.PI) ).clone().scale( 0.35 ) );
                        var rot1 = new pc.Quat().setFromEulerAngles_Unity( 0, c.red ? 180 : 0, 0 ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( 25.0 * k, 0, 0 ) );
                        var f2 = Bridge.Int.clip32((($t7 = cyc * 1.6 + c.frame * 0.37, $t7 - Math.floor($t7 / 1.0) * 1.0) * n)) % n;
                        (c.red ? this.redPool : this.bluePool).Add(($t8 = this.set.runFrames)[f2], p, rot1, fat.$clone().clone().scale( (s * (1.0 + 0.25 * k)) ));
                    }
                } finally {
                    if (Bridge.is($t6, System.IDisposable)) {
                        $t6.System$IDisposable$Dispose();
                    }
                }
                // knocked-up guys: tumbling through the air, swelling a bit just before they pop
                $t9 = Bridge.getEnumerator(this.flyers);
                try {
                    while ($t9.moveNext()) {
                        var fl = $t9.Current.$clone();
                        var k1 = fl.t / fl.life;
                        var sw = k1 > 0.75 ? 1.0 + (k1 - 0.75) * 2.4 : 1.0;
                        (fl.red ? this.redPool : this.bluePool).Add(($t10 = this.set.runFrames)[fl.frame], fl.pos, fl.rot, fat.$clone().clone().scale( (s * 1.15 * sw) ));
                    }
                } finally {
                    if (Bridge.is($t9, System.IDisposable)) {
                        $t9.System$IDisposable$Dispose();
                    }
                }
                // popping guys: a quick hop up, swell, then shrink away to nothing (whole body, never cut)
                $t11 = Bridge.getEnumerator(this.dying);
                try {
                    while ($t11.moveNext()) {
                        var d1 = $t11.Current.$clone();
                        var k2 = d1.t / 0.2;
                        var sc1 = k2 < 0.3 ? 1.0 + k2 : 1.3 * (1.0 - (k2 - 0.3) / 0.7);
                        var p1 = d1.pos.$clone().add( pc.Vec3.UP.clone().clone().scale( Math.sin(k2 * UnityEngine.Mathf.PI) ).clone().scale( 0.45 ) );
                        var rot2 = (d1.red ? new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 ) : pc.Quat.IDENTITY.clone()).clone().mul( new pc.Quat().setFromEulerAngles_Unity( k2 * 50.0 * (d1.frame % 2 === 0 ? 1 : -1), 0, 0 ) );
                        (d1.red ? this.redPool : this.bluePool).Add(($t12 = this.set.runFrames)[d1.frame], p1, rot2, fat.$clone().clone().scale( (s * UnityEngine.Mathf.Max(0.01, sc1)) ));
                    }
                } finally {
                    if (Bridge.is($t11, System.IDisposable)) {
                        $t11.System$IDisposable$Dispose();
                    }
                }

                this.bluePool.End();
                this.redPool.End();
                this.fx.Draw();
            },
            /*CrowdTitan.CrowdTitanGame.Draw end.*/


        }
    });
    /*CrowdTitan.CrowdTitanGame end.*/

    /*CrowdTitan.CrowdTitanGame+BonusWall start.*/
    /**
     * A bonus wall after the boss. The kicked boss breaks it if he still has enough power.
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.BonusWall
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.BonusWall", {
        $kind: 1002,
        fields: {
            z: 0,
            mult: 0,
            hp: 0,
            col: null,
            broken: false,
            root: null,
            label: null,
            bricks: null,
            whole: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.BonusWall#init", this ); }

                this.col = new UnityEngine.Color();
                this.bricks = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+BonusWall end.*/

    /*CrowdTitan.CrowdTitanGame+Boss start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Boss", {
        $kind: 1002,
        fields: {
            z: 0,
            hp: 0,
            hp0: 0,
            tr: null,
            flinch: 0,
            taunted: false
        }
    });
    /*CrowdTitan.CrowdTitanGame+Boss end.*/

    /*CrowdTitan.CrowdTitanGame+Charger start.*/
    /**
     * A guy from the front who runs into the middle to crash into an enemy.
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.Charger
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.Charger", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#getDefaultValue", this ); }
 return new CrowdTitan.CrowdTitanGame.Charger(); }
            }
        },
        fields: {
            from: null,
            to: null,
            t: 0,
            red: false,
            frame: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#init", this ); }

                this.from = new UnityEngine.Vector3();
                this.to = new UnityEngine.Vector3();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#getHashCode", this ); }

                var h = Bridge.addHash([1926483370, this.from, this.to, this.t, this.red, this.frame]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#equals", this ); }

                if (!Bridge.is(o, CrowdTitan.CrowdTitanGame.Charger)) {
                    return false;
                }
                return Bridge.equals(this.from, o.from) && Bridge.equals(this.to, o.to) && Bridge.equals(this.t, o.t) && Bridge.equals(this.red, o.red) && Bridge.equals(this.frame, o.frame);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Charger#$clone", this ); }

                var s = to || new CrowdTitan.CrowdTitanGame.Charger();
                s.from = this.from.$clone();
                s.to = this.to.$clone();
                s.t = this.t;
                s.red = this.red;
                s.frame = this.frame;
                return s;
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Charger end.*/

    /*CrowdTitan.CrowdTitanGame+Debris start.*/
    /**
     * A brick that flies off: simple falling and bouncing on the road (no physics engine in the playable).
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.Debris
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.Debris", {
        $kind: 1002,
        fields: {
            tr: null,
            vel: null,
            spin: null,
            life: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Debris#init", this ); }

                this.vel = new UnityEngine.Vector3();
                this.spin = new UnityEngine.Vector3();
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Debris end.*/

    /*CrowdTitan.CrowdTitanGame+Dying start.*/
    /**
     * A guy who just lost: he squashes flat and pops in 0.2 s.
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.Dying
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.Dying", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#getDefaultValue", this ); }
 return new CrowdTitan.CrowdTitanGame.Dying(); }
            }
        },
        fields: {
            pos: null,
            t: 0,
            red: false,
            frame: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#init", this ); }

                this.pos = new UnityEngine.Vector3();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#getHashCode", this ); }

                var h = Bridge.addHash([1852406187, this.pos, this.t, this.red, this.frame]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#equals", this ); }

                if (!Bridge.is(o, CrowdTitan.CrowdTitanGame.Dying)) {
                    return false;
                }
                return Bridge.equals(this.pos, o.pos) && Bridge.equals(this.t, o.t) && Bridge.equals(this.red, o.red) && Bridge.equals(this.frame, o.frame);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Dying#$clone", this ); }

                var s = to || new CrowdTitan.CrowdTitanGame.Dying();
                s.pos = this.pos.$clone();
                s.t = this.t;
                s.red = this.red;
                s.frame = this.frame;
                return s;
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Dying end.*/

    /*CrowdTitan.CrowdTitanGame+Flyer start.*/
    /**
     * A guy knocked into the air by a crash: he tumbles and pops.
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.Flyer
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.Flyer", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#getDefaultValue", this ); }
 return new CrowdTitan.CrowdTitanGame.Flyer(); }
            }
        },
        fields: {
            pos: null,
            vel: null,
            spin: null,
            rot: null,
            t: 0,
            life: 0,
            red: false,
            frame: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.vel = new UnityEngine.Vector3();
                this.spin = new UnityEngine.Vector3();
                this.rot = new UnityEngine.Quaternion();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#getHashCode", this ); }

                var h = Bridge.addHash([1702456504, this.pos, this.vel, this.spin, this.rot, this.t, this.life, this.red, this.frame]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#equals", this ); }

                if (!Bridge.is(o, CrowdTitan.CrowdTitanGame.Flyer)) {
                    return false;
                }
                return Bridge.equals(this.pos, o.pos) && Bridge.equals(this.vel, o.vel) && Bridge.equals(this.spin, o.spin) && Bridge.equals(this.rot, o.rot) && Bridge.equals(this.t, o.t) && Bridge.equals(this.life, o.life) && Bridge.equals(this.red, o.red) && Bridge.equals(this.frame, o.frame);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Flyer#$clone", this ); }

                var s = to || new CrowdTitan.CrowdTitanGame.Flyer();
                s.pos = this.pos.$clone();
                s.vel = this.vel.$clone();
                s.spin = this.spin.$clone();
                s.rot = this.rot.$clone();
                s.t = this.t;
                s.life = this.life;
                s.red = this.red;
                s.frame = this.frame;
                return s;
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Flyer end.*/

    /*CrowdTitan.CrowdTitanGame+Gate start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Gate", {
        $kind: 1002,
        fields: {
            z: 0,
            L: null,
            R: null,
            win: 0,
            fail: 0,
            done: false,
            h: 0,
            cur: 0,
            growT: 0,
            grown: false,
            glass: null,
            postL: null,
            postR: null,
            bar: null,
            capL: null,
            capR: null,
            liquid: null,
            rings: null,
            labels: null,
            root: null,
            panels: null,
            parts: null,
            glued: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Gate#init", this ); }

                this.h = 1.0;
                this.cur = 1.0;
                this.growT = -99.0;
                this.glass = System.Array.init(2, null, UnityEngine.Transform);
                this.postL = System.Array.init(2, null, UnityEngine.Transform);
                this.postR = System.Array.init(2, null, UnityEngine.Transform);
                this.bar = System.Array.init(2, null, UnityEngine.Transform);
                this.capL = System.Array.init(2, null, UnityEngine.Transform);
                this.capR = System.Array.init(2, null, UnityEngine.Transform);
                this.liquid = System.Array.init(2, null, UnityEngine.Transform);
                this.rings = System.Array.create(null, null, UnityEngine.Transform, 2, 4);
                this.labels = System.Array.init(2, null, TMPro.TextMeshPro);
                this.panels = System.Array.init(2, null, UnityEngine.Transform);
                this.parts = System.Array.init([new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor(), new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor()], System.Collections.Generic.List$1(UnityEngine.GameObject));
                this.glued = System.Array.init(2, null, CrowdTitan.Merger.Result);
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Gate end.*/

    /*CrowdTitan.CrowdTitanGame+Mob start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Mob", {
        $kind: 1002,
        fields: {
            z: 0,
            n: 0,
            n0: 0,
            done: false
        }
    });
    /*CrowdTitan.CrowdTitanGame+Mob end.*/

    /*CrowdTitan.CrowdTitanGame+Opt start.*/
    /**
     * One side of a gate. t: '+', 'x', '-', 'M' (merge), 'G' (mega merge). titans = a gate for titans.
     *
     * @private
     * @class CrowdTitan.CrowdTitanGame.Opt
     */
    Bridge.define("CrowdTitan.CrowdTitanGame.Opt", {
        $kind: 1002,
        fields: {
            t: 0,
            v: 0,
            titans: false
        },
        props: {
            Label: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Opt#Label#get", this ); }

                    switch (this.t) {
                        case 43: 
                            return "+" + this.v + ((this.titans ? "\n<size=45%>" + ((this.v === 1 ? "TITAN" : "TITANS") || "") + "</size>" : "") || "");
                        case 120: 
                            return "x" + this.v + ((this.titans ? "\n<size=45%>TITANS</size>" : "") || "");
                        case 45: 
                            return "-" + this.v;
                        case 71: 
                            return "MEGA\nMERGE";
                        default: 
                            return "MERGE";
                    }
                }
            },
            /**
             * What the gate says while you are still a crowd (titan gates look like normal gates).
             *
             * @instance
             * @public
             * @readonly
             * @memberof CrowdTitan.CrowdTitanGame.Opt
             * @function CrowdLabel
             * @type string
             */
            CrowdLabel: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Opt#CrowdLabel#get", this ); }

                    switch (this.t) {
                        case 43: 
                            return "+" + this.v;
                        case 120: 
                            return "x" + this.v;
                        case 45: 
                            return "-" + this.v;
                        case 71: 
                        case 77: 
                            return "MERGE";
                        default: 
                            return "";
                    }
                }
            },
            Short: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Opt#Short#get", this ); }

                    switch (this.t) {
                        case 43: 
                            return "+" + this.v;
                        case 120: 
                            return "x" + this.v;
                        case 45: 
                            return "-" + this.v;
                        case 71: 
                            return "MEGA!";
                        default: 
                            return "MERGE";
                    }
                }
            },
            Col: {
                get: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Opt#Col#get", this ); }

                    switch (this.t) {
                        case 77: 
                            return CrowdTitan.CrowdTitanGame.Purple.$clone();
                        case 71: 
                            return new pc.Color( 1.0, 0.72, 0.12, 1 );
                        case 45: 
                            return CrowdTitan.CrowdTitanGame.Red.$clone();
                        default: 
                            return this.titans ? new pc.Color( 0.3, 0.45, 1.0, 1 ) : new pc.Color( 0.22, 0.62, 1.0, 1 );
                    }
                }
            }
        },
        ctors: {
            ctor: function (t, v, titans) {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Opt#ctor", this ); }

                if (v === void 0) { v = 0; }
                if (titans === void 0) { titans = false; }

                this.$initialize();
                this.t = t;
                this.v = v;
                this.titans = titans;
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Opt end.*/

    /*CrowdTitan.CrowdTitanGame+Phase start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Phase", {
        $kind: 1006,
        statics: {
            fields: {
                Intro: 0,
                WaitStart: 1,
                Run: 2,
                Merge: 3,
                Clash: 4,
                Boss: 5,
                Won: 6,
                Lost: 7
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Phase end.*/

    /*CrowdTitan.CrowdTitanGame+Rig start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Rig", {
        $kind: 1002,
        fields: {
            tr: null,
            anim: null,
            r: null,
            pop: 0,
            mergeOff: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Rig#init", this ); }

                this.mergeOff = new UnityEngine.Vector2();
                this.pop = 1.0;
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Rig end.*/

    /*CrowdTitan.CrowdTitanGame+Unit start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Unit", {
        $kind: 1002,
        fields: {
            pos: null,
            vel: null,
            i: 0,
            slot: 0,
            passed: false,
            born: 0,
            mergeOff: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Unit#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.vel = new UnityEngine.Vector2();
                this.mergeOff = new UnityEngine.Vector2();
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Unit end.*/

    /*CrowdTitan.CrowdTitanGame+Wall start.*/
    Bridge.define("CrowdTitan.CrowdTitanGame.Wall", {
        $kind: 1002,
        fields: {
            z: 0,
            done: false,
            broken: false,
            root: null,
            bricks: null,
            whole: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.CrowdTitanGame.Wall#init", this ); }

                this.bricks = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
            }
        }
    });
    /*CrowdTitan.CrowdTitanGame+Wall end.*/

    /*CrowdTitan.Fx start.*/
    /**
     * Cheap particles: little glowing cubes. Playable: drawn as one mesh per color, rebuilt every frame.
     *
     * @public
     * @class CrowdTitan.Fx
     */
    Bridge.define("CrowdTitan.Fx", {
        statics: {
            fields: {
                Max: 0,
                cubeT: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#init", this ); }

                    this.Max = 800;
                }
            },
            methods: {
                /*CrowdTitan.Fx.CubeData:static start.*/
                CubeData: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#CubeData", this ); }

                    if (CrowdTitan.Fx.cubeT != null) {
                        return;
                    }
                    var t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
                    for (var axis = 0; axis < 3; axis = (axis + 1) | 0) {
                        for (var side = 0; side < 2; side = (side + 1) | 0) {
                            var a1 = (((axis + 1) | 0)) % 3, a2 = (((axis + 2) | 0)) % 3;
                            var q = System.Array.init(4, 0, System.Int32);
                            for (var k = 0; k < 4; k = (k + 1) | 0) {
                                var u = (k === 1 || k === 2) ? 1 : 0, v = k >= 2 ? 1 : 0;
                                q[k] = (side << axis) | (u << a1) | (v << a2);
                            }
                            // pick the winding whose face normal points out (Unity: clockwise = front)
                            var n = CrowdTitan.Fx.Corner(q[1]).sub( CrowdTitan.Fx.Corner(q[0]) );
                            var m = CrowdTitan.Fx.Corner(q[2]).sub( CrowdTitan.Fx.Corner(q[0]) );
                            var sg = side === 1 ? 1.0 : -1.0;
                            var outDir = axis === 0 ? new pc.Vec3( sg, 0.0, 0.0 ) : axis === 1 ? new pc.Vec3( 0.0, sg, 0.0 ) : new pc.Vec3( 0.0, 0.0, sg );
                            var flip = new pc.Vec3().cross( n, m ).dot( outDir ) < 0.0;
                            if (flip) {
                                t.AddRange(System.Array.init([q[0], q[2], q[1], q[0], q[3], q[2]], System.Int32));
                            } else {
                                t.AddRange(System.Array.init([q[0], q[1], q[2], q[0], q[2], q[3]], System.Int32));
                            }
                        }
                    }
                    CrowdTitan.Fx.cubeT = t.ToArray();
                },
                /*CrowdTitan.Fx.CubeData:static end.*/

                /*CrowdTitan.Fx.Corner:static start.*/
                Corner: function (i) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Corner", this ); }

                    return new pc.Vec3( (i & 1) !== 0 ? 1.0 : -1.0, (i & 2) !== 0 ? 1.0 : -1.0, (i & 4) !== 0 ? 1.0 : -1.0 );
                },
                /*CrowdTitan.Fx.Corner:static end.*/


            }
        },
        fields: {
            ps: null,
            cols: null,
            mats: null,
            meshes: null,
            vs: null,
            ns: null,
            tris: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#init", this ); }

                this.ps = new (System.Collections.Generic.List$1(CrowdTitan.Fx.P)).ctor();
                this.cols = new (System.Collections.Generic.List$1(UnityEngine.Color)).ctor();
                this.mats = new (System.Collections.Generic.List$1(UnityEngine.Material)).ctor();
                this.meshes = new (System.Collections.Generic.List$1(UnityEngine.Mesh)).ctor();
                this.vs = new (System.Collections.Generic.List$1(System.Collections.Generic.List$1(UnityEngine.Vector3))).ctor();
                this.ns = new (System.Collections.Generic.List$1(System.Collections.Generic.List$1(UnityEngine.Vector3))).ctor();
                this.tris = new (System.Collections.Generic.List$1(System.Collections.Generic.List$1(System.Int32))).ctor();
            }
        },
        methods: {
            /*CrowdTitan.Fx.ColIdx start.*/
            ColIdx: function (c) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#ColIdx", this ); }

                for (var i = 0; i < this.cols.Count; i = (i + 1) | 0) {
                    if (pc.Color.equals( this.cols.getItem(i), c )) {
                        return i;
                    }
                }
                this.cols.add(c.$clone());
                this.mats.add(CrowdTitan.Art.Lit(c, 0.2, 0.9));
                return ((this.cols.Count - 1) | 0);
            },
            /*CrowdTitan.Fx.ColIdx end.*/

            /*CrowdTitan.Fx.Burst start.*/
            Burst: function (at, c, n, speed, size, up) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Burst", this ); }

                var $t;
                if (up === void 0) { up = 1.2; }
                var ci = this.ColIdx(c);
                for (var i = 0; i < n && this.ps.Count < CrowdTitan.Fx.Max; i = (i + 1) | 0) {
                    var d = UnityEngine.Random.onUnitSphere.$clone();
                    d.y = Math.abs(d.y) * up + 0.15;
                    var life = UnityEngine.Random.Range$1(0.45, 1.0);
                    this.ps.add(($t = new CrowdTitan.Fx.P(), $t.pos = at.$clone(), $t.vel = d.clone().normalize().$clone().clone().scale( UnityEngine.Random.Range$1(speed * 0.35, speed) ), $t.rot = UnityEngine.Random.rotation.$clone(), $t.axis = UnityEngine.Random.onUnitSphere.$clone(), $t.angVel = UnityEngine.Random.Range$1(0.4, 1.0) * 720.0, $t.life = life, $t.max = life, $t.size = UnityEngine.Random.Range$1(size * 0.6, size * 1.3), $t.col = ci, $t));
                }
            },
            /*CrowdTitan.Fx.Burst end.*/

            /*CrowdTitan.Fx.Shards start.*/
            /**
             * Glass pieces flying out of a gate panel (center, width, height).
             *
             * @instance
             * @public
             * @this CrowdTitan.Fx
             * @memberof CrowdTitan.Fx
             * @param   {UnityEngine.Vector3}    center    
             * @param   {number}                 w         
             * @param   {number}                 h         
             * @param   {UnityEngine.Color}      c         
             * @param   {number}                 n
             * @return  {void}
             */
            Shards: function (center, w, h, c, n) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Shards", this ); }

                var $t;
                var ci = this.ColIdx(c);
                var cw = this.ColIdx(pc.Color.lerp( c, new pc.Color( 1, 1, 1, 1 ), 0.6 ));
                for (var i = 0; i < n && this.ps.Count < CrowdTitan.Fx.Max; i = (i + 1) | 0) {
                    var p = center.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-w / 2, w / 2), UnityEngine.Random.Range$1(-h / 2, h / 2), 0 ) );
                    var v = new pc.Vec3( (p.x - center.x) * 2.2, UnityEngine.Random.Range$1(2.0, 6.0), UnityEngine.Random.Range$1(5.0, 11.0) );
                    var life = UnityEngine.Random.Range$1(0.6, 1.1);
                    this.ps.add(($t = new CrowdTitan.Fx.P(), $t.pos = p.$clone(), $t.vel = v.$clone(), $t.rot = UnityEngine.Random.rotation.$clone(), $t.axis = UnityEngine.Random.onUnitSphere.$clone(), $t.angVel = UnityEngine.Random.Range$1(0.4, 1.0) * 900.0, $t.life = life, $t.max = life, $t.size = UnityEngine.Random.Range$1(0.18, 0.38), $t.col = i % 4 === 0 ? cw : ci, $t.shard = true, $t));
                }
            },
            /*CrowdTitan.Fx.Shards end.*/

            /*CrowdTitan.Fx.Ring start.*/
            /**
             * A flat ring of bits shooting outward along the ground.
             *
             * @instance
             * @public
             * @this CrowdTitan.Fx
             * @memberof CrowdTitan.Fx
             * @param   {UnityEngine.Vector3}    center    
             * @param   {UnityEngine.Color}      c         
             * @param   {number}                 n         
             * @param   {number}                 speed     
             * @param   {number}                 size
             * @return  {void}
             */
            Ring: function (center, c, n, speed, size) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Ring", this ); }

                var $t;
                var ci = this.ColIdx(c);
                for (var i = 0; i < n && this.ps.Count < CrowdTitan.Fx.Max; i = (i + 1) | 0) {
                    var a = i / n * UnityEngine.Mathf.PI * 2.0;
                    var d = new pc.Vec3( Math.cos(a), 0.15, Math.sin(a) );
                    var life = UnityEngine.Random.Range$1(0.4, 0.7);
                    this.ps.add(($t = new CrowdTitan.Fx.P(), $t.pos = center.$clone().add( d.$clone().clone().scale( 0.5 ) ), $t.vel = d.$clone().clone().scale( speed ).clone().scale( UnityEngine.Random.Range$1(0.85, 1.15) ), $t.rot = UnityEngine.Random.rotation.$clone(), $t.axis = UnityEngine.Random.onUnitSphere.$clone(), $t.angVel = UnityEngine.Random.Range$1(0.4, 1.0) * 400.0, $t.life = life, $t.max = life, $t.size = size, $t.col = ci, $t));
                }
            },
            /*CrowdTitan.Fx.Ring end.*/

            /*CrowdTitan.Fx.Confetti start.*/
            Confetti: function (center, w, d, n) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Confetti", this ); }

                var $t;
                var cc = System.Array.init([
                    new pc.Color( 1.0, 0.85, 0.2, 1 ), 
                    new pc.Color( 0.3, 1.0, 0.55, 1 ), 
                    new pc.Color( 0.3, 0.65, 1.0, 1 ), 
                    new pc.Color( 1.0, 0.4, 0.85, 1 ), 
                    new pc.Color( 1, 1, 1, 1 )
                ], UnityEngine.Color);
                for (var i = 0; i < n && this.ps.Count < CrowdTitan.Fx.Max; i = (i + 1) | 0) {
                    var life = UnityEngine.Random.Range$1(2.0, 3.2);
                    this.ps.add(($t = new CrowdTitan.Fx.P(), $t.pos = center.$clone().add( new pc.Vec3( UnityEngine.Random.Range$1(-w, w), UnityEngine.Random.Range$1(0.0, 2.0), UnityEngine.Random.Range$1(-d, d) ) ), $t.vel = new pc.Vec3( UnityEngine.Random.Range$1(-1.0, 1.0), UnityEngine.Random.Range$1(-1.0, 0.5), UnityEngine.Random.Range$1(-1.0, 1.0) ), $t.rot = UnityEngine.Random.rotation.$clone(), $t.axis = UnityEngine.Random.onUnitSphere.$clone(), $t.angVel = UnityEngine.Random.Range$1(0.4, 1.0) * 400.0, $t.life = life, $t.max = life, $t.size = UnityEngine.Random.Range$1(0.12, 0.22), $t.col = this.ColIdx(cc[UnityEngine.Random.Range(0, cc.length)]), $t.confetti = true, $t));
                }
            },
            /*CrowdTitan.Fx.Confetti end.*/

            /*CrowdTitan.Fx.Update start.*/
            Update: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Update", this ); }

                for (var i = 0; i < this.ps.Count; i = (i + 1) | 0) {
                    var p = this.ps.getItem(i).$clone();
                    if (p.confetti) {
                        p.vel.y -= 2.5 * dt;
                        p.vel = p.vel.$clone().clone().scale( 1.0 - 1.2 * dt );
                        p.vel.x += Math.sin(p.life * 6.0 + i) * 3.0 * dt;
                    } else {
                        p.vel.y -= 16.0 * dt;
                    }
                    p.pos = p.pos.$clone().add( p.vel.$clone().clone().scale( dt ) );
                    var half = p.size * 0.5;
                    if (p.pos.y < half) {
                        p.pos.y = half;
                        p.vel.y *= -0.3;
                        p.vel.x *= 0.6;
                        p.vel.z *= 0.6;
                    }
                    p.ang += p.angVel * dt;
                    p.life -= dt;
                    this.ps.setItem(i, p.$clone());
                }
                this.ps.RemoveAll(function (p1) {
                    return p1.life <= 0.0;
                });
            },
            /*CrowdTitan.Fx.Update end.*/

            /*CrowdTitan.Fx.Draw start.*/
            Draw: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx#Draw", this ); }

                var $t;
                CrowdTitan.Fx.CubeData();
                while (this.meshes.Count < this.mats.Count) {
                    var go = new UnityEngine.GameObject.$ctor2("Fx" + this.meshes.Count);
                    var mesh = ($t = new UnityEngine.Mesh.ctor(), $t.name = "Fx", $t);
                    mesh.MarkDynamic();
                    go.AddComponent(UnityEngine.MeshFilter).sharedMesh = mesh;
                    var r = go.AddComponent(UnityEngine.MeshRenderer);
                    r.sharedMaterial = this.mats.getItem(this.meshes.Count);
                    r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                    r.receiveShadows = false;
                    this.meshes.add(mesh);
                    this.vs.add(new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor());
                    this.ns.add(new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor());
                    this.tris.add(new (System.Collections.Generic.List$1(System.Int32)).ctor());
                }
                for (var c = 0; c < this.meshes.Count; c = (c + 1) | 0) {
                    this.vs.getItem(c).clear();
                    this.ns.getItem(c).clear();
                    this.tris.getItem(c).clear();
                }
                $t = Bridge.getEnumerator(this.ps);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current.$clone();
                        var s = p.size * Math.max(0, Math.min(1, p.life / p.max * 2.5)) * 0.5;
                        var sx = s, sy = s, sz = s;
                        if (p.confetti) {
                            sy = s * 0.15;
                            sz = s * 0.7;
                        } else if (p.shard) {
                            sy = s * 0.08;
                            sz = s * 0.8;
                        }
                        var v = this.vs.getItem(p.col);
                        if (v.Count > 60000) {
                            continue;
                        }
                        var n = this.ns.getItem(p.col);
                        var t = this.tris.getItem(p.col);
                        // the cube's three edges after rotating, as plain numbers (much cheaper in the web build)
                        var q = new pc.Quat().setFromAxisAngle( p.axis, p.ang ).clone().mul( p.rot );
                        var ax = q.transformVector( new pc.Vec3( sx, 0.0, 0.0 ) );
                        var ay = q.transformVector( new pc.Vec3( 0.0, sy, 0.0 ) );
                        var az = q.transformVector( new pc.Vec3( 0.0, 0.0, sz ) );
                        var px = p.pos.x, py = p.pos.y, pz = p.pos.z;
                        var inv = 1.0 / UnityEngine.Mathf.Max(1E-05, Math.sqrt(sx * sx + sy * sy + sz * sz)); // every corner is this far from the middle
                        var b = v.Count;
                        for (var k = 0; k < 8; k = (k + 1) | 0) {
                            var cx = (k & 1) !== 0 ? 1.0 : -1.0, cy = (k & 2) !== 0 ? 1.0 : -1.0, cz = (k & 4) !== 0 ? 1.0 : -1.0;
                            var ox = ax.x * cx + ay.x * cy + az.x * cz;
                            var oy = ax.y * cx + ay.y * cy + az.y * cz;
                            var oz = ax.z * cx + ay.z * cy + az.z * cz;
                            v.add(new pc.Vec3( px + ox, py + oy, pz + oz ));
                            n.add(new pc.Vec3( ox * inv, oy * inv, oz * inv )); // points out from the middle: soft round light, fine for tiny glowing bits
                        }
                        for (var k1 = 0; k1 < CrowdTitan.Fx.cubeT.length; k1 = (k1 + 1) | 0) {
                            t.add(((b + CrowdTitan.Fx.cubeT[k1]) | 0));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                for (var c1 = 0; c1 < this.meshes.Count; c1 = (c1 + 1) | 0) {
                    var m = this.meshes.getItem(c1);
                    m.Clear();
                    if (this.vs.getItem(c1).Count === 0) {
                        continue;
                    }
                    m.SetVertices(this.vs.getItem(c1));
                    m.SetNormals(this.ns.getItem(c1));
                    m.SetTriangles(this.tris.getItem(c1), 0);
                    m.bounds = new pc.BoundingBox( pc.Vec3.ZERO.clone(), new pc.Vec3( 1, 1, 1 ).clone().scale( 2000.0 ).scale( 0.5 ) );
                }
            },
            /*CrowdTitan.Fx.Draw end.*/


        }
    });
    /*CrowdTitan.Fx end.*/

    /*CrowdTitan.Fx+P start.*/
    Bridge.define("CrowdTitan.Fx.P", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#getDefaultValue", this ); }
 return new CrowdTitan.Fx.P(); }
            }
        },
        fields: {
            pos: null,
            vel: null,
            axis: null,
            rot: null,
            ang: 0,
            angVel: 0,
            life: 0,
            max: 0,
            size: 0,
            col: 0,
            confetti: false,
            shard: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#init", this ); }

                this.pos = new UnityEngine.Vector3();
                this.vel = new UnityEngine.Vector3();
                this.axis = new UnityEngine.Vector3();
                this.rot = new UnityEngine.Quaternion();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#getHashCode", this ); }

                var h = Bridge.addHash([80, this.pos, this.vel, this.axis, this.rot, this.ang, this.angVel, this.life, this.max, this.size, this.col, this.confetti, this.shard]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#equals", this ); }

                if (!Bridge.is(o, CrowdTitan.Fx.P)) {
                    return false;
                }
                return Bridge.equals(this.pos, o.pos) && Bridge.equals(this.vel, o.vel) && Bridge.equals(this.axis, o.axis) && Bridge.equals(this.rot, o.rot) && Bridge.equals(this.ang, o.ang) && Bridge.equals(this.angVel, o.angVel) && Bridge.equals(this.life, o.life) && Bridge.equals(this.max, o.max) && Bridge.equals(this.size, o.size) && Bridge.equals(this.col, o.col) && Bridge.equals(this.confetti, o.confetti) && Bridge.equals(this.shard, o.shard);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CrowdTitan.Fx.P#$clone", this ); }

                var s = to || new CrowdTitan.Fx.P();
                s.pos = this.pos.$clone();
                s.vel = this.vel.$clone();
                s.axis = this.axis.$clone();
                s.rot = this.rot.$clone();
                s.ang = this.ang;
                s.angVel = this.angVel;
                s.life = this.life;
                s.max = this.max;
                s.size = this.size;
                s.col = this.col;
                s.confetti = this.confetti;
                s.shard = this.shard;
                return s;
            }
        }
    });
    /*CrowdTitan.Fx+P end.*/
    /** @namespace System */

    /**
     * @memberof System
     * @callback System.Action
     * @return  {void}
     */


    /*CrowdTitan.GameConfig start.*/
    Bridge.define("CrowdTitan.GameConfig", {
        statics: {
            fields: {
                ModeKey: null,
                /**
                 * Fired a few seconds after the end card shows in an ad mode. The editor recorder listens to stop recording.
                 *
                 * @static
                 * @public
                 * @memberof CrowdTitan.GameConfig
                 * @type System.Action
                 */
                AdFinished: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameConfig#init", this ); }

                    this.ModeKey = "CT_Mode";
                }
            }
        }
    });
    /*CrowdTitan.GameConfig end.*/

    /*CrowdTitan.GameMode start.*/
    /**
     * How the level runs: played by a person, or auto-played for an ad video.
     *
     * @public
     * @class CrowdTitan.GameMode
     */
    Bridge.define("CrowdTitan.GameMode", {
        $kind: 6,
        statics: {
            fields: {
                Play: 0,
                AdWin: 1,
                AdFail: 2
            }
        }
    });
    /*CrowdTitan.GameMode end.*/

    /*CrowdTitan.GameUI start.*/
    /**
     * All the 2D screen stuff: number pills, captions, boss bar, fake finger, flash and end card. Built from code.
     *
     * @public
     * @class CrowdTitan.GameUI
     */
    Bridge.define("CrowdTitan.GameUI", {
        statics: {
            fields: {
                BarW: 0,
                BarH: 0,
                Gold: null,
                Green: null,
                RedText: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#init", this ); }

                    this.Gold = new UnityEngine.Color();
                    this.Green = new UnityEngine.Color();
                    this.RedText = new UnityEngine.Color();
                    this.BarW = 600.0;
                    this.BarH = 46.0;
                    this.Gold = new pc.Color( 1.0, 0.85, 0.2, 1 );
                    this.Green = new pc.Color( 0.45, 1.0, 0.6, 1 );
                    this.RedText = new pc.Color( 1.0, 0.42, 0.42, 1 );
                }
            },
            methods: {
                /*CrowdTitan.GameUI.RT:static start.*/
                RT: function (name, parent) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#RT", this ); }

                    var $t, $t1;
                    var go = new UnityEngine.GameObject.$ctor3(name, UnityEngine.RectTransform);
                    go.transform.SetParent(parent, false);
                    var r = Bridge.cast(go.transform, UnityEngine.RectTransform);
                    // playable: Luna starts new UI boxes at the bottom-left corner, Unity in the middle. Say it out loud.
                    r.anchorMin = ($t = ($t1 = new pc.Vec2( 0.5, 0.5 ), r.pivot = $t1.$clone(), $t1), r.anchorMax = $t.$clone(), $t);
                    r.anchoredPosition = pc.Vec2.ZERO.clone();
                    r.sizeDelta = new pc.Vec2( 100.0, 100.0 );
                    return r;
                },
                /*CrowdTitan.GameUI.RT:static end.*/

                /*CrowdTitan.GameUI.Stretch:static start.*/
                Stretch: function (r) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Stretch", this ); }

                    var $t;
                    r.anchorMin = pc.Vec2.ZERO.clone();
                    r.anchorMax = pc.Vec2.ONE.clone();
                    r.offsetMin = ($t = pc.Vec2.ZERO.clone(), r.offsetMax = $t.$clone(), $t);
                },
                /*CrowdTitan.GameUI.Stretch:static end.*/

                /*CrowdTitan.GameUI.SetTop:static start.*/
                SetTop: function (r, x, y, w, h) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetTop", this ); }

                    var $t;
                    r.anchorMin = ($t = new pc.Vec2( 0.5, 1.0 ), r.anchorMax = $t.$clone(), $t);
                    r.anchoredPosition = new pc.Vec2( x, y );
                    r.sizeDelta = new pc.Vec2( w, h );
                },
                /*CrowdTitan.GameUI.SetTop:static end.*/

                /*CrowdTitan.GameUI.Img:static start.*/
                Img: function (r, c, sliced, s) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Img", this ); }

                    if (s === void 0) { s = null; }
                    var i = r.gameObject.AddComponent(UnityEngine.UI.Image);
                    // Luna ignores 9-slice corners: use a ready-drawn rounded box, stretched
                    i.sprite = sliced ? CrowdTitan.Art.BoxSprite : s;
                    i.type = UnityEngine.UI.Image.Type.Simple;
                    i.color = c.$clone();
                    i.raycastTarget = false;
                    return i;
                },
                /*CrowdTitan.GameUI.Img:static end.*/

                /*CrowdTitan.GameUI.Txt:static start.*/
                Txt: function (parent, s, size, c, outline) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Txt", this ); }

                    var r = CrowdTitan.GameUI.RT("Text", parent);
                    r.sizeDelta = new pc.Vec2( 1000, size * 1.4 );
                    var t = r.gameObject.AddComponent(TMPro.TextMeshProUGUI);
                    if (UnityEngine.Object.op_Implicit(CrowdTitan.Art.Font)) {
                        t.font = CrowdTitan.Art.Font;
                    }
                    t.text = s;
                    t.fontSize = size;
                    t.color = c.$clone();
                    t.alignment = TMPro.TextAlignmentOptions.Center;
                    t.fontStyle = UnityEngine.Object.op_Implicit(CrowdTitan.Art.Font) ? TMPro.FontStyles.Normal : TMPro.FontStyles.Bold;
                    t.characterSpacing = 2.0;
                    t.enableWordWrapping = false;
                    t.overflowMode = TMPro.TextOverflowModes.Overflow;
                    t.raycastTarget = false;
                    if (outline > 0) {
                        t.outlineWidth = outline;
                        t.outlineColor = new UnityEngine.Color32.$ctor1(0, 0, 0, 210);
                    }
                    return t;
                },
                /*CrowdTitan.GameUI.Txt:static end.*/

                /*CrowdTitan.GameUI.BuildHand:static start.*/
                BuildHand: function (parent) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#BuildHand", this ); }

                    // A simple pointing hand made of rounded boxes. The pivot (0,0) is the fingertip.
                    var h = CrowdTitan.GameUI.RT("Hand", parent);
                    h.sizeDelta = pc.Vec2.ZERO.clone();
                    var pic = UnityEngine.Resources.Load(UnityEngine.Sprite, "HandPointer");
                    if (UnityEngine.Object.op_Implicit(pic)) {
                        // the cartoon hand picture, turned so the finger points up; its fingertip sits on the touch point
                        var r = CrowdTitan.GameUI.RT("Pic", h);
                        r.pivot = new pc.Vec2( 0.845, 0.665 );
                        r.anchoredPosition = pc.Vec2.ZERO.clone();
                        r.sizeDelta = new pc.Vec2( 430.0, 430.0 * pic.rect.height / pic.rect.width );
                        r.localScale = new pc.Vec3( -1.0, 1.0, 1.0 ); // mirrored: a right hand
                        r.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -72.0 );
                        var img = r.gameObject.AddComponent(UnityEngine.UI.Image);
                        img.sprite = pic;
                        img.raycastTarget = false;
                        return h;
                    }
                    // (playable: the hand picture is always there; the old box-hand fallback was removed)
                    h.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 0.85 );
                    return h;
                },
                /*CrowdTitan.GameUI.BuildHand:static end.*/

                /*CrowdTitan.GameUI.EaseOutBack:static start.*/
                EaseOutBack: function (t) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#EaseOutBack", this ); }

                    var c1 = 1.70158, c3 = 2.70158;
                    return 1.0 + c3 * Math.pow(t - 1.0, 3) + c1 * Math.pow(t - 1.0, 2);
                },
                /*CrowdTitan.GameUI.EaseOutBack:static end.*/


            }
        },
        fields: {
            cam: null,
            canvas: null,
            root: null,
            worldLayer: null,
            hudLayer: null,
            topLayer: null,
            captionRT: null,
            captionTxt: null,
            caption: null,
            captionPop: 0,
            progressMask: null,
            progressMarker: null,
            marks: null,
            progress: 0,
            crowdPill: null,
            mobPill: null,
            titanPill: null,
            bossBar: null,
            bossFill: null,
            bossTxt: null,
            flash: null,
            flashA: 0,
            hand: null,
            handRing: null,
            hint: null,
            hintBox: null,
            endCard: null,
            endButton: null,
            endT: 0,
            floaters: null,
            PlayerAnchor: null,
            OnButton: null,
            time: 0,
            progRoot: null,
            big: null,
            bigT: 0,
            bigLife: 0,
            stars: null,
            starsWon: 0,
            coinsWon: 0,
            coinTxt: null,
            OnStar: null,
            OnCoinTick: null,
            title: null,
            rays: null,
            endHand: null,
            ribbon: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#init", this ); }

                this.caption = "";
                this.captionPop = 1.0;
                this.marks = new (System.Collections.Generic.List$1(CrowdTitan.GameUI.MarkDot)).ctor();
                this.floaters = new (System.Collections.Generic.List$1(CrowdTitan.GameUI.Floater)).ctor();
            },
            ctor: function (cam) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#ctor", this ); }

                var $t, $t1, $t2, $t3, $t4, $t5, $t6, $t7, $t8;
                this.$initialize();
                this.cam = cam;
                var cgo = new UnityEngine.GameObject.$ctor4("UI", [UnityEngine.Canvas, UnityEngine.UI.CanvasScaler, UnityEngine.UI.GraphicRaycaster]);
                this.canvas = cgo.GetComponent(UnityEngine.Canvas);
                this.canvas.renderMode = UnityEngine.RenderMode.ScreenSpaceOverlay;
                this.canvas.sortingOrder = 10;
                var sc = cgo.GetComponent(UnityEngine.UI.CanvasScaler);
                sc.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
                sc.referenceResolution = new pc.Vec2( 1080, 1920 );
                sc.matchWidthOrHeight = 0.5;
                this.root = Bridge.cast(cgo.transform, UnityEngine.RectTransform);
                // playable: no EventSystem; the game checks taps itself (Luna's uGUI buttons don't fire)

                // the web build has no post-processing: a soft dark vignette like the video's
                var vig = this.Layer("Vignette");
                var vimg = vig.gameObject.AddComponent(UnityEngine.UI.Image);
                vimg.sprite = CrowdTitan.Art.Vignette;
                vimg.color = new pc.Color( 0.05, 0.08, 0.22, 0.45 );
                vimg.raycastTarget = false;
                this.worldLayer = this.Layer("World");
                this.hudLayer = this.Layer("Hud");
                this.topLayer = this.Layer("Top");

                this.crowdPill = this.MakePill(new pc.Color( 0.16, 0.42, 1.0, 1 ));
                this.mobPill = this.MakePill(new pc.Color( 0.9, 0.2, 0.27, 1 ));
                this.titanPill = this.MakePill(new pc.Color( 0.48, 0.24, 1.0, 1 ));

                // boss bar
                this.bossBar = CrowdTitan.GameUI.RT("BossBar", this.worldLayer);
                this.bossBar.sizeDelta = new pc.Vec2( 380, 62 );
                CrowdTitan.GameUI.Img(this.bossBar, new pc.Color( 0, 0, 0, 0.75 ), true);
                this.bossFill = CrowdTitan.GameUI.RT("Fill", this.bossBar);
                this.bossFill.anchorMin = ($t = new pc.Vec2( 0, 0.5 ), this.bossFill.anchorMax = $t.$clone(), $t);
                this.bossFill.pivot = new pc.Vec2( 0, 0.5 );
                this.bossFill.anchoredPosition = new pc.Vec2( 7, 0 );
                this.bossFill.sizeDelta = new pc.Vec2( 366, 48 );
                CrowdTitan.GameUI.Img(this.bossFill, new pc.Color( 1.0, 0.23, 0.29, 1 ), true);
                this.bossTxt = CrowdTitan.GameUI.Txt(this.bossBar, "", 44, new pc.Color( 1, 1, 1, 1 ), 0.2);
                CrowdTitan.GameUI.Stretch(this.bossTxt.rectTransform$1);
                var bossLabel = CrowdTitan.GameUI.Txt(this.bossBar, "BOSS", 40, new pc.Color( 1.0, 0.8, 0.82, 1 ), 0.25);
                bossLabel.rectTransform$1.anchoredPosition = new pc.Vec2( 0, 62 );

                // progress bar: a track that fills up (revealed by a mask, so the round ends never stretch),
                // dots for each gate/army/wall, a player marker and a boss face at the end
                var prog = (this.progRoot = CrowdTitan.GameUI.RT("Progress", this.hudLayer));
                CrowdTitan.GameUI.SetTop(prog, 45, -120, CrowdTitan.GameUI.BarW, CrowdTitan.GameUI.BarH);
                var shadowBar = CrowdTitan.GameUI.RT("Shadow", prog);
                CrowdTitan.GameUI.Stretch(shadowBar);
                shadowBar.offsetMin = new pc.Vec2( -9, -17 );
                shadowBar.offsetMax = new pc.Vec2( 9, 1 );
                CrowdTitan.GameUI.Img(shadowBar, new pc.Color( 0.03, 0.05, 0.15, 0.35 ), true);
                var rim = CrowdTitan.GameUI.RT("Rim", prog);
                CrowdTitan.GameUI.Stretch(rim);
                rim.offsetMin = new pc.Vec2( -9, -9 );
                rim.offsetMax = new pc.Vec2( 9, 9 );
                CrowdTitan.GameUI.Img(rim, new pc.Color( 0.08, 0.1, 0.22, 1.0 ), true);
                var track = CrowdTitan.GameUI.RT("Track", prog);
                CrowdTitan.GameUI.Stretch(track);
                CrowdTitan.GameUI.Img(track, new pc.Color( 0.13, 0.17, 0.3, 0.92 ), true);
                this.progressMask = CrowdTitan.GameUI.RT("Mask", prog);
                this.progressMask.anchorMin = ($t1 = new pc.Vec2( 0, 0.5 ), this.progressMask.anchorMax = $t1.$clone(), $t1);
                this.progressMask.pivot = new pc.Vec2( 0, 0.5 );
                this.progressMask.sizeDelta = new pc.Vec2( 0, CrowdTitan.GameUI.BarH );
                this.progressMask.gameObject.AddComponent(UnityEngine.UI.RectMask2D);
                var fill = CrowdTitan.GameUI.RT("Fill", this.progressMask);
                fill.anchorMin = ($t2 = new pc.Vec2( 0, 0.5 ), fill.anchorMax = $t2.$clone(), $t2);
                fill.pivot = new pc.Vec2( 0, 0.5 );
                fill.sizeDelta = new pc.Vec2( CrowdTitan.GameUI.BarW, CrowdTitan.GameUI.BarH );
                CrowdTitan.GameUI.Img(fill, new pc.Color( 1.0, 0.72, 0.1, 1 ), true);
                var shine = CrowdTitan.GameUI.RT("Shine", fill);
                shine.anchorMin = new pc.Vec2( 0, 0.5 );
                shine.anchorMax = new pc.Vec2( 1, 1 );
                shine.offsetMin = new pc.Vec2( 10, 0 );
                shine.offsetMax = new pc.Vec2( -10, -6 );
                CrowdTitan.GameUI.Img(shine, new pc.Color( 1.0, 0.95, 0.55, 0.9 ), true);

                // boss face at the end of the bar
                var face = CrowdTitan.GameUI.RT("BossFace", prog);
                face.anchorMin = ($t3 = new pc.Vec2( 1, 0.5 ), face.anchorMax = $t3.$clone(), $t3);
                face.anchoredPosition = new pc.Vec2( 30, 0 );
                face.sizeDelta = new pc.Vec2( 104, 104 );
                CrowdTitan.GameUI.Img(face, new pc.Color( 1, 1, 1, 1 ), false, CrowdTitan.Art.Round);
                var faceIn = CrowdTitan.GameUI.RT("In", face);
                CrowdTitan.GameUI.Stretch(faceIn);
                faceIn.offsetMin = new pc.Vec2( 8, 8 );
                faceIn.offsetMax = new pc.Vec2( -8, -8 );
                CrowdTitan.GameUI.Img(faceIn, new pc.Color( 0.9, 0.18, 0.25, 1 ), false, CrowdTitan.Art.Round);
                $t4 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                try {
                    while ($t4.moveNext()) {
                        var side = $t4.Current;
                        var eye = CrowdTitan.GameUI.RT("Eye", faceIn);
                        eye.sizeDelta = new pc.Vec2( 22, 22 );
                        eye.anchoredPosition = new pc.Vec2( Bridge.Int.mul(side, 18), 4 );
                        CrowdTitan.GameUI.Img(eye, new pc.Color( 1, 1, 1, 1 ), false, CrowdTitan.Art.Round);
                        var pupil = CrowdTitan.GameUI.RT("Pupil", eye);
                        pupil.sizeDelta = new pc.Vec2( 11, 11 );
                        pupil.anchoredPosition = new pc.Vec2( Bridge.Int.mul(((-side) | 0), 2), -2 );
                        CrowdTitan.GameUI.Img(pupil, new pc.Color( 0.1, 0.05, 0.1, 1 ), false, CrowdTitan.Art.Round);
                        var brow = CrowdTitan.GameUI.RT("Brow", faceIn);
                        brow.sizeDelta = new pc.Vec2( 30, 9 );
                        brow.anchoredPosition = new pc.Vec2( Bridge.Int.mul(side, 17), 21 );
                        brow.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, side * -22.0 );
                        CrowdTitan.GameUI.Img(brow, new pc.Color( 0.15, 0.03, 0.06, 1 ), true);
                    }
                } finally {
                    if (Bridge.is($t4, System.IDisposable)) {
                        $t4.System$IDisposable$Dispose();
                    }
                }
                var mouth = CrowdTitan.GameUI.RT("Mouth", faceIn);
                mouth.sizeDelta = new pc.Vec2( 30, 9 );
                mouth.anchoredPosition = new pc.Vec2( 0, -20 );
                CrowdTitan.GameUI.Img(mouth, new pc.Color( 0.15, 0.03, 0.06, 1 ), true);

                // level badge: a round shield with the level number, "LEVEL" on a little tag under it
                var badge = CrowdTitan.GameUI.RT("LevelBadge", prog);
                badge.anchorMin = ($t5 = new pc.Vec2( 0, 0.5 ), badge.anchorMax = $t5.$clone(), $t5);
                badge.anchoredPosition = new pc.Vec2( -62, 4 );
                badge.sizeDelta = new pc.Vec2( 118, 118 );
                CrowdTitan.GameUI.Img(badge, new pc.Color( 0.08, 0.1, 0.22, 1 ), false, CrowdTitan.Art.Round);
                var bIn = CrowdTitan.GameUI.RT("In", badge);
                CrowdTitan.GameUI.Stretch(bIn);
                bIn.offsetMin = new pc.Vec2( 9, 9 );
                bIn.offsetMax = new pc.Vec2( -9, -9 );
                CrowdTitan.GameUI.Img(bIn, new pc.Color( 0.24, 0.55, 1.0, 1 ), false, CrowdTitan.Art.Round);
                var bShine = CrowdTitan.GameUI.RT("Shine", bIn);
                bShine.anchorMin = new pc.Vec2( 0.18, 0.55 );
                bShine.anchorMax = new pc.Vec2( 0.82, 0.9 );
                bShine.offsetMin = ($t6 = pc.Vec2.ZERO.clone(), bShine.offsetMax = $t6.$clone(), $t6);
                CrowdTitan.GameUI.Img(bShine, new pc.Color( 1.0, 1.0, 1.0, 0.25 ), true);
                var num = CrowdTitan.GameUI.Txt(bIn, "1", 72, new pc.Color( 1, 1, 1, 1 ), 0.3);
                CrowdTitan.GameUI.Stretch(num.rectTransform$1);
                num.rectTransform$1.offsetMin = new pc.Vec2( 0, 6 );
                var tag = CrowdTitan.GameUI.RT("Tag", badge);
                tag.anchoredPosition = new pc.Vec2( 0, -60 );
                tag.sizeDelta = new pc.Vec2( 120, 40 );
                CrowdTitan.GameUI.Img(tag, new pc.Color( 1.0, 0.78, 0.15, 1 ), true);
                var tagT = CrowdTitan.GameUI.Txt(tag, "LEVEL", 28, new pc.Color( 0.35, 0.2, 0.02, 1 ), 0.0);
                CrowdTitan.GameUI.Stretch(tagT.rectTransform$1);

                // the player marker (blue ball) that slides along
                this.progressMarker = CrowdTitan.GameUI.RT("Marker", prog);
                this.progressMarker.anchorMin = ($t7 = new pc.Vec2( 0, 0.5 ), this.progressMarker.anchorMax = $t7.$clone(), $t7);
                this.progressMarker.sizeDelta = new pc.Vec2( 66, 66 );
                CrowdTitan.GameUI.Img(this.progressMarker, new pc.Color( 1, 1, 1, 1 ), false, CrowdTitan.Art.Round);
                var mIn = CrowdTitan.GameUI.RT("In", this.progressMarker);
                CrowdTitan.GameUI.Stretch(mIn);
                mIn.offsetMin = new pc.Vec2( 8, 8 );
                mIn.offsetMax = new pc.Vec2( -8, -8 );
                CrowdTitan.GameUI.Img(mIn, new pc.Color( 0.2, 0.5, 1.0, 1 ), false, CrowdTitan.Art.Round);

                // caption
                this.captionRT = CrowdTitan.GameUI.RT("Caption", this.hudLayer);
                CrowdTitan.GameUI.SetTop(this.captionRT, 0, -235, 600, 110);
                CrowdTitan.GameUI.Img(this.captionRT, new pc.Color( 0, 0, 0, 0.7 ), true);
                this.captionTxt = CrowdTitan.GameUI.Txt(this.captionRT, "", 62, new pc.Color( 1, 1, 1, 1 ), 0.0);
                CrowdTitan.GameUI.Stretch(this.captionTxt.rectTransform$1);
                this.captionRT.gameObject.SetActive(false);

                // hint
                // (on a dark box, so it reads on the bright road)
                this.hintBox = CrowdTitan.GameUI.RT("HintBox", this.hudLayer);
                this.hintBox.anchorMin = ($t8 = new pc.Vec2( 0.5, 0.24 ), this.hintBox.anchorMax = $t8.$clone(), $t8);
                this.hintBox.sizeDelta = new pc.Vec2( 800, 130 );
                CrowdTitan.GameUI.Img(this.hintBox, new pc.Color( 0.03, 0.05, 0.18, 0.72 ), true);
                this.hint = CrowdTitan.GameUI.Txt(this.hintBox, "HOLD & DRAG TO PLAY", 70, new pc.Color( 1, 1, 1, 1 ), 0.25);
                CrowdTitan.GameUI.Stretch(this.hint.rectTransform$1);
                this.hintBox.gameObject.SetActive(false);

                // fake finger
                this.handRing = CrowdTitan.GameUI.RT("Ring", this.topLayer);
                this.handRing.sizeDelta = new pc.Vec2( 150, 150 );
                CrowdTitan.GameUI.Img(this.handRing, new pc.Color( 1, 1, 1, 0.8 ), false, CrowdTitan.Art.Ring);
                this.hand = CrowdTitan.GameUI.BuildHand(this.topLayer);
                this.hand.gameObject.SetActive(false);
                this.handRing.gameObject.SetActive(false);

                // flash
                var fl = CrowdTitan.GameUI.RT("Flash", this.topLayer);
                CrowdTitan.GameUI.Stretch(fl);
                this.flash = CrowdTitan.GameUI.Img(fl, new pc.Color( 1, 1, 1, 0 ), false, null);
            }
        },
        methods: {
            /*CrowdTitan.GameUI.Layer start.*/
            Layer: function (name) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Layer", this ); }

                var r = CrowdTitan.GameUI.RT(name, this.root);
                CrowdTitan.GameUI.Stretch(r);
                return r;
            },
            /*CrowdTitan.GameUI.Layer end.*/

            /*CrowdTitan.GameUI.MakePill start.*/
            MakePill: function (c) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#MakePill", this ); }

                var $t;
                var p = ($t = new CrowdTitan.GameUI.Pill(), $t.rt = CrowdTitan.GameUI.RT("Pill", this.worldLayer), $t);
                p.rt.sizeDelta = new pc.Vec2( 150, 88 );
                var border = CrowdTitan.GameUI.RT("Border", p.rt);
                CrowdTitan.GameUI.Stretch(border);
                border.offsetMin = new pc.Vec2( -6, -6 );
                border.offsetMax = new pc.Vec2( 6, 6 );
                CrowdTitan.GameUI.Img(border, new pc.Color( 1, 1, 1, 1 ), true);
                p.bg = CrowdTitan.GameUI.Img(p.rt, c, true);
                // the pill's own Image sits on p.rt, so draw the border behind it
                border.SetAsFirstSibling();
                var inner = CrowdTitan.GameUI.RT("Inner", p.rt);
                CrowdTitan.GameUI.Stretch(inner);
                p.inner = CrowdTitan.GameUI.Img(inner, c, true);
                p.baseCol = c.$clone();
                p.bg.color = new pc.Color( 0, 0, 0, 0 );
                p.txt = CrowdTitan.GameUI.Txt(p.rt, "0", 58, new pc.Color( 1, 1, 1, 1 ), 0.12);
                CrowdTitan.GameUI.Stretch(p.txt.rectTransform$1);
                p.rt.gameObject.SetActive(false);
                return p;
            },
            /*CrowdTitan.GameUI.MakePill end.*/

            /*CrowdTitan.GameUI.SetCaption start.*/
            SetCaption: function (s) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetCaption", this ); }

                if (Bridge.referenceEquals(s, this.caption)) {
                    return;
                }
                this.caption = s;
                this.captionPop = 0.0;
                this.captionRT.gameObject.SetActive(!System.String.isNullOrEmpty(s));
                this.captionTxt.text = s;
                this.captionRT.sizeDelta = new pc.Vec2( this.captionTxt.GetPreferredValues$2(s).x + 90, 110 );
            },
            /*CrowdTitan.GameUI.SetCaption end.*/

            /*CrowdTitan.GameUI.SetProgress start.*/
            SetProgress: function (p) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetProgress", this ); }

                this.progress = Math.max(0, Math.min(1, p));
            },
            /*CrowdTitan.GameUI.SetProgress end.*/

            /*CrowdTitan.GameUI.HideProgress start.*/
            /**
             * Ad videos: no level bar, so the eye stays on the action.
             *
             * @instance
             * @public
             * @this CrowdTitan.GameUI
             * @memberof CrowdTitan.GameUI
             * @return  {void}
             */
            HideProgress: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#HideProgress", this ); }

                this.progRoot.gameObject.SetActive(false);
            },
            /*CrowdTitan.GameUI.HideProgress end.*/

            /*CrowdTitan.GameUI.SetMilestones start.*/
            /**
             * Puts a dot on the progress bar for each thing on the road (t = 0..1 along the bar).
             *
             * @instance
             * @public
             * @this CrowdTitan.GameUI
             * @memberof CrowdTitan.GameUI
             * @param   {System.Collections.Generic.List$1}    list
             * @return  {void}
             */
            SetMilestones: function (list) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetMilestones", this ); }

                var $t, $t1, $t2;
                var bar = Bridge.cast(this.progressMask.parent, UnityEngine.RectTransform);
                $t = Bridge.getEnumerator(list);
                try {
                    while ($t.moveNext()) {
                        var mk = $t.Current.$clone();
                        var t = mk.t;
                        var col = mk.col.$clone();
                        if (t <= 0.0 || t >= 1.0) {
                            continue;
                        }
                        var dot = CrowdTitan.GameUI.RT("Dot", bar);
                        dot.anchorMin = ($t1 = new pc.Vec2( 0, 0.5 ), dot.anchorMax = $t1.$clone(), $t1);
                        dot.anchoredPosition = new pc.Vec2( t * CrowdTitan.GameUI.BarW, 0 );
                        dot.sizeDelta = new pc.Vec2( 26, 26 );
                        CrowdTitan.GameUI.Img(dot, new pc.Color( 1, 1, 1, 1 ), false, CrowdTitan.Art.Round);
                        var inn = CrowdTitan.GameUI.RT("In", dot);
                        CrowdTitan.GameUI.Stretch(inn);
                        inn.offsetMin = new pc.Vec2( 6, 6 );
                        inn.offsetMax = new pc.Vec2( -6, -6 );
                        this.marks.add(($t2 = new CrowdTitan.GameUI.MarkDot(), $t2.dot = dot, $t2.inner = CrowdTitan.GameUI.Img(inn, col, false, CrowdTitan.Art.Round), $t2.t = t, $t2.col = col.$clone(), $t2));
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.progressMarker.SetAsLastSibling();
            },
            /*CrowdTitan.GameUI.SetMilestones end.*/

            /*CrowdTitan.GameUI.SetPill start.*/
            SetPill: function (p, on, world, s, upPx, value) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetPill", this ); }

                if (upPx === void 0) { upPx = 0.0; }
                if (value === void 0) { value = -2147483648; }
                var sp = { v : new UnityEngine.Vector3() };
                if (!on || !this.OnScreen(world, sp)) {
                    if (p.rt.gameObject.activeSelf) {
                        p.rt.gameObject.SetActive(false);
                    }
                    return;
                }
                if (!p.rt.gameObject.activeSelf) {
                    p.rt.gameObject.SetActive(true);
                }
                if (!Bridge.referenceEquals(p.last, s)) {
                    p.last = s;
                    p.txt.text = s;
                    p.rt.sizeDelta = new pc.Vec2( UnityEngine.Mathf.Max(130, p.txt.GetPreferredValues$2(s).x + 60), 88 );
                }
                if (value !== -2147483648 && value !== p.lastValue) {
                    if (p.lastValue !== -2147483648) {
                        if (value > p.lastValue) {
                            p.tint = 1.0;
                            p.bump = UnityEngine.Mathf.Max(p.bump, 0.6); // swell up while counting up
                        } else {
                            p.tint = -1.0;
                            p.shakeT = 0.3; // shiver while losing guys
                            p.bump = UnityEngine.Mathf.Max(p.bump, 0.3);
                        }
                    }
                    p.lastValue = value;
                }
                var wobble = p.shakeT > 0.0 ? Math.sin(this.time * 70.0) * 9.0 * (p.shakeT / 0.3) : 0.0;
                p.rt.position = sp.v.$clone().add( new pc.Vec3( wobble, upPx, 0 ).clone().scale( this.canvas.scaleFactor ) );
                // squash and stretch: wide-and-short when hit, tall pop when growing
                var b = p.bump;
                var sx = 1.0 + 0.28 * b * (p.tint >= 0 ? 1.0 : 1.3);
                var sy = 1.0 + 0.28 * b * (p.tint >= 0 ? 1.2 : 0.5);
                p.rt.localScale = new pc.Vec3( sx, sy, 1.0 );
                var c = p.tint >= 0 ? pc.Color.lerp( p.baseCol, new pc.Color( 0.2, 0.85, 0.35, 1 ), p.tint * 0.85 ) : pc.Color.lerp( p.baseCol, new pc.Color( 1.0, 0.25, 0.25, 1 ), -p.tint * 0.6 );
                p.inner.color = c.$clone();
            },
            /*CrowdTitan.GameUI.SetPill end.*/

            /*CrowdTitan.GameUI.SetBoss start.*/
            SetBoss: function (on, world, hp, hp0) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetBoss", this ); }

                var sp = { v : new UnityEngine.Vector3() };
                if (!on || !this.OnScreen(world, sp)) {
                    this.bossBar.gameObject.SetActive(false);
                    return;
                }
                this.bossBar.gameObject.SetActive(true);
                this.bossBar.position = sp.v.$clone();
                this.bossFill.sizeDelta = new pc.Vec2( UnityEngine.Mathf.Max(0, 366.0 * hp / hp0), 48 );
                this.bossFill.gameObject.SetActive(hp > 0);
                this.bossTxt.text = hp + " HP";
            },
            /*CrowdTitan.GameUI.SetBoss end.*/

            /*CrowdTitan.GameUI.SetHand start.*/
            SetHand: function (on, world) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetHand", this ); }

                var $t, $t1;
                var unused = { v : new UnityEngine.Vector3() };
                var vis = on && this.OnScreen(world, unused); // (named, not '_': the web compiler)
                this.hand.gameObject.SetActive(vis);
                this.handRing.gameObject.SetActive(vis);
                if (!vis) {
                    return;
                }
                var sp = { v : new UnityEngine.Vector3() };
                this.OnScreen(world, sp);
                var press = 0.5 + 0.5 * Math.sin(this.time * 7.0);
                this.hand.position = sp.v.$clone().add( new pc.Vec3( 10, -10 - press * 10, 0 ).clone().scale( this.canvas.scaleFactor ) );
                this.handRing.position = sp.v.$clone();
                this.handRing.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (0.7 + ($t = this.time * 1.6, $t - Math.floor($t / 1.0) * 1.0) * 0.6) );
                this.handRing.GetComponent(UnityEngine.UI.Image).color = new pc.Color( 1, 1, 1, 0.85 * (1.0 - ($t1 = this.time * 1.6, $t1 - Math.floor($t1 / 1.0) * 1.0)) );
            },
            /*CrowdTitan.GameUI.SetHand end.*/

            /*CrowdTitan.GameUI.SetHint start.*/
            SetHint: function (on) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#SetHint", this ); }

                if (this.hintBox.gameObject.activeSelf !== on) {
                    this.hintBox.gameObject.SetActive(on);
                }
            },
            /*CrowdTitan.GameUI.SetHint end.*/

            /*CrowdTitan.GameUI.Flash start.*/
            Flash: function (a) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Flash", this ); }

                this.flashA = UnityEngine.Mathf.Max(this.flashA, a);
            },
            /*CrowdTitan.GameUI.Flash end.*/

            /*CrowdTitan.GameUI.Float start.*/
            Float: function (s, world, c, size, life, follow) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Float", this ); }

                var $t;
                if (size === void 0) { size = 70.0; }
                if (life === void 0) { life = 1.1; }
                if (follow === void 0) { follow = false; }
                var t = CrowdTitan.GameUI.Txt(this.worldLayer, s, size, c, 0.25);
                this.floaters.add(($t = new CrowdTitan.GameUI.Floater(), $t.t = t, $t.world = world.$clone(), $t.follow = follow, $t.life = life, $t.max = life, $t.size = size, $t.rise = follow ? 190.0 : 0.0, $t));
            },
            /*CrowdTitan.GameUI.Float end.*/

            /*CrowdTitan.GameUI.BigText start.*/
            /**
             * Huge text that slams onto the screen (used for the hook and big moments).
             *
             * @instance
             * @public
             * @this CrowdTitan.GameUI
             * @memberof CrowdTitan.GameUI
             * @param   {string}    s       
             * @param   {number}    life    
             * @param   {number}    y
             * @return  {void}
             */
            BigText: function (s, life, y) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#BigText", this ); }

                if (life === void 0) { life = 1.6; }
                if (y === void 0) { y = 330.0; }
                if (!UnityEngine.Object.op_Implicit(this.big)) {
                    this.big = CrowdTitan.GameUI.Txt(this.hudLayer, "", 150, new pc.Color( 1, 1, 1, 1 ), 0.32);
                    this.big.enableWordWrapping = true;
                    this.big.rectTransform$1.sizeDelta = new pc.Vec2( 1000, 420 );
                    this.big.lineSpacing = -18.0;
                    this.big.enableVertexGradient = true;
                    this.big.colorGradient = new TMPro.VertexGradient.$ctor2(new pc.Color( 1, 1, 1, 1 ), new pc.Color( 1, 1, 1, 1 ), CrowdTitan.GameUI.Gold.$clone(), new pc.Color( 1.0, 0.6, 0.1, 1 ));
                    this.big.outlineColor = new UnityEngine.Color32.$ctor1(40, 15, 60, 255);
                }
                this.big.text = s;
                this.big.rectTransform$1.anchoredPosition = new pc.Vec2( 0, y );
                this.big.gameObject.SetActive(true);
                this.bigT = 0.0;
                this.bigLife = life;
            },
            /*CrowdTitan.GameUI.BigText end.*/

            /*CrowdTitan.GameUI.UpdateBig start.*/
            UpdateBig: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#UpdateBig", this ); }

                if (!UnityEngine.Object.op_Implicit(this.big) || !this.big.gameObject.activeSelf) {
                    return;
                }
                this.bigT += dt;
                var k;
                if (this.bigT < 0.16) {
                    k = pc.math.lerp(2.6, 0.92, this.bigT / 0.16);
                } else {
                    if (this.bigT < 0.3) {
                        k = pc.math.lerp(0.92, 1.0, (this.bigT - 0.16) / 0.14);
                    } else {
                        k = 1.0 + 0.03 * Math.sin((this.bigT - 0.3) * 9.0);
                    }
                }
                var a = 1.0;
                var outT = this.bigT - (this.bigLife - 0.25);
                if (outT > 0.0) {
                    k += outT * 2.0;
                    a = 1.0 - outT / 0.25;
                }
                this.big.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( k );
                this.big.rectTransform$1.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -4.0 + Math.sin(this.bigT * 3.0) * 1.5 );
                this.big.alpha = Math.max(0, Math.min(1, a));
                if (this.bigT >= this.bigLife) {
                    this.big.gameObject.SetActive(false);
                }
            },
            /*CrowdTitan.GameUI.UpdateBig end.*/

            /*CrowdTitan.GameUI.ShowEnd start.*/
            ShowEnd: function (win, ad, sub, starCount, coins) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#ShowEnd", this ); }

                var $t, $t1;
                if (UnityEngine.Object.op_Implicit(this.endCard)) {
                    return;
                }
                this.starsWon = starCount;
                this.coinsWon = coins;
                this.endCard = CrowdTitan.GameUI.RT("EndCard", this.topLayer);
                CrowdTitan.GameUI.Stretch(this.endCard);
                // fade only at the top and bottom, so the scene (the knocked-out boss) stays visible
                var bg = CrowdTitan.GameUI.Img(this.endCard, new pc.Color( 0.03, 0.04, 0.14, 1.0 ), false, CrowdTitan.Art.VGradient);
                bg.raycastTarget = true;

                // light rays + stars
                this.rays = CrowdTitan.GameUI.RT("Rays", this.endCard);
                this.rays.sizeDelta = new pc.Vec2( 900, 900 );
                this.rays.anchoredPosition = new pc.Vec2( 0, 640 );
                CrowdTitan.GameUI.Img(this.rays, win ? new pc.Color( 1.0, 0.9, 0.4, 0.35 ) : new pc.Color( 1.0, 0.5, 0.5, 0.18 ), false, CrowdTitan.Art.Rays);
                this.stars = System.Array.init(3, null, UnityEngine.RectTransform);
                for (var i = 0; i < 3; i = (i + 1) | 0) {
                    var back = CrowdTitan.GameUI.RT("StarBack", this.endCard);
                    back.sizeDelta = pc.Vec2.ONE.clone().scale( (i === 1 ? 250 : 190) );
                    back.anchoredPosition = new pc.Vec2( Bridge.Int.mul((((i - 1) | 0)), 250), ((640 + (i === 1 ? 45 : 0)) | 0) );
                    back.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, (((1 - i) | 0)) * 12.0 );
                    CrowdTitan.GameUI.Img(back, new pc.Color( 0.05, 0.06, 0.18, 0.75 ), false, CrowdTitan.Art.Star);
                    var st = CrowdTitan.GameUI.RT("Star", back);
                    CrowdTitan.GameUI.Stretch(st);
                    st.offsetMin = new pc.Vec2( 6, 6 );
                    st.offsetMax = new pc.Vec2( -6, -6 );
                    CrowdTitan.GameUI.Img(st, CrowdTitan.GameUI.Gold, false, CrowdTitan.Art.Star);
                    var hl = CrowdTitan.GameUI.RT("Shine", st);
                    hl.anchorMin = new pc.Vec2( 0.4, 0.52 );
                    hl.anchorMax = new pc.Vec2( 0.6, 0.7 );
                    hl.offsetMin = ($t = pc.Vec2.ZERO.clone(), hl.offsetMax = $t.$clone(), $t);
                    CrowdTitan.GameUI.Img(hl, new pc.Color( 1.0, 1.0, 0.85, 0.7 ), false, CrowdTitan.Art.Round);
                    st.localScale = pc.Vec3.ZERO.clone();
                    this.stars[i] = st;
                }

                // ribbon banner with the title
                this.ribbon = CrowdTitan.GameUI.RT("Ribbon", this.endCard);
                this.ribbon.anchoredPosition = new pc.Vec2( 0, 410 );
                this.ribbon.sizeDelta = new pc.Vec2( 900, 170 );
                var ribCol = win ? new pc.Color( 1.0, 0.6, 0.12, 1 ) : new pc.Color( 0.92, 0.22, 0.3, 1 );
                $t1 = Bridge.getEnumerator(System.Array.init([-1, 1], System.Int32));
                try {
                    while ($t1.moveNext()) {
                        var side = $t1.Current;
                        var tail = CrowdTitan.GameUI.RT("Tail", this.ribbon);
                        tail.sizeDelta = new pc.Vec2( 150, 120 );
                        tail.anchoredPosition = new pc.Vec2( Bridge.Int.mul(side, 440), -38 );
                        CrowdTitan.GameUI.Img(tail, pc.Color.lerp( ribCol, new pc.Color( 0, 0, 0, 1 ), 0.35 ), true);
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                var ribShadow = CrowdTitan.GameUI.RT("Shadow", this.ribbon);
                CrowdTitan.GameUI.Stretch(ribShadow);
                ribShadow.anchoredPosition = new pc.Vec2( 0, -14 );
                CrowdTitan.GameUI.Img(ribShadow, pc.Color.lerp( ribCol, new pc.Color( 0, 0, 0, 1 ), 0.45 ), true);
                var ribFace = CrowdTitan.GameUI.RT("Face", this.ribbon);
                CrowdTitan.GameUI.Stretch(ribFace);
                CrowdTitan.GameUI.Img(ribFace, ribCol, true);
                var ribShine = CrowdTitan.GameUI.RT("Shine", ribFace);
                ribShine.anchorMin = new pc.Vec2( 0, 0.55 );
                ribShine.anchorMax = new pc.Vec2( 1, 1 );
                ribShine.offsetMin = new pc.Vec2( 30, 0 );
                ribShine.offsetMax = new pc.Vec2( -30, -12 );
                CrowdTitan.GameUI.Img(ribShine, new pc.Color( 1.0, 1.0, 1.0, 0.22 ), true);
                var t = CrowdTitan.GameUI.Txt(this.ribbon, win ? "LEVEL COMPLETE!" : "SO CLOSE!", 104, new pc.Color( 1, 1, 1, 1 ), 0.28);
                CrowdTitan.GameUI.Stretch(t.rectTransform$1);
                t.rectTransform$1.offsetMin = new pc.Vec2( 40, 8 );
                t.rectTransform$1.offsetMax = new pc.Vec2( -40, 0 );
                t.enableAutoSizing = true;
                t.fontSizeMin = 50;
                t.fontSizeMax = 104;
                t.outlineColor = new UnityEngine.Color32.$ctor1(70, 25, 5, 255);
                this.title = this.ribbon;

                var subT = CrowdTitan.GameUI.Txt(this.endCard, sub, 46, new pc.Color( 1, 1, 1, 1 ), 0.25);
                subT.rectTransform$1.anchoredPosition = new pc.Vec2( 0, 278 );

                // reward panel
                var panel = CrowdTitan.GameUI.RT("Reward", this.endCard);
                panel.anchoredPosition = new pc.Vec2( 0, 150 );
                panel.sizeDelta = new pc.Vec2( 440, 130 );
                CrowdTitan.GameUI.Img(panel, new pc.Color( 0.03, 0.05, 0.16, 0.82 ), true);
                var coinIcon = CrowdTitan.GameUI.RT("Coin", panel);
                coinIcon.sizeDelta = new pc.Vec2( 92, 92 );
                coinIcon.anchoredPosition = new pc.Vec2( -130, 0 );
                CrowdTitan.GameUI.Img(coinIcon, new pc.Color( 0.85, 0.5, 0.05, 1 ), false, CrowdTitan.Art.Round);
                var coinIn = CrowdTitan.GameUI.RT("In", coinIcon);
                CrowdTitan.GameUI.Stretch(coinIn);
                coinIn.offsetMin = new pc.Vec2( 10, 10 );
                coinIn.offsetMax = new pc.Vec2( -10, -10 );
                CrowdTitan.GameUI.Img(coinIn, CrowdTitan.GameUI.Gold, false, CrowdTitan.Art.Round);
                var coinS = CrowdTitan.GameUI.Txt(coinIn, "$", 54, new pc.Color( 0.8, 0.45, 0.02, 1 ), 0.0);
                CrowdTitan.GameUI.Stretch(coinS.rectTransform$1);
                this.coinTxt = CrowdTitan.GameUI.Txt(panel, "+0", 92, CrowdTitan.GameUI.Gold, 0.22);
                this.coinTxt.rectTransform$1.sizeDelta = new pc.Vec2( 260, 130 ); // centered box right of the coin (Luna ignored left-align)
                this.coinTxt.rectTransform$1.anchoredPosition = new pc.Vec2( 60, 0 );
                panel.gameObject.SetActive(coins > 0);

                // smaller game logo
                var logo1 = CrowdTitan.GameUI.Txt(this.endCard, "CROWD", 110, new pc.Color( 0.4, 0.7, 1.0, 1 ), 0.3);
                logo1.rectTransform$1.anchoredPosition = new pc.Vec2( -20, -120 );
                logo1.rectTransform$1.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, 4.0 );
                var logo2 = CrowdTitan.GameUI.Txt(this.endCard, "TITAN", 150, CrowdTitan.GameUI.Gold, 0.3);
                logo2.rectTransform$1.anchoredPosition = new pc.Vec2( 20, -235 );
                logo2.rectTransform$1.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, 4.0 );
                logo2.outlineColor = new UnityEngine.Color32.$ctor1(80, 30, 0, 255);

                // big call-to-action button
                this.endButton = CrowdTitan.GameUI.RT("Button", this.endCard);
                this.endButton.sizeDelta = new pc.Vec2( 720, 200 );
                this.endButton.anchoredPosition = new pc.Vec2( 0, -520 );
                var shadow = CrowdTitan.GameUI.RT("Shadow", this.endButton);
                CrowdTitan.GameUI.Stretch(shadow);
                shadow.anchoredPosition = new pc.Vec2( 0, -16 );
                CrowdTitan.GameUI.Img(shadow, new pc.Color( 0.04, 0.35, 0.1, 1 ), true);
                var hit = CrowdTitan.GameUI.Img(this.endButton, new pc.Color( 1, 1, 1, 0 ), true); // invisible, only catches the click
                hit.raycastTarget = true;
                var faceTop = CrowdTitan.GameUI.RT("Face", this.endButton);
                CrowdTitan.GameUI.Stretch(faceTop);
                var face = CrowdTitan.GameUI.Img(faceTop, new pc.Color( 0.22, 0.82, 0.32, 1 ), true);
                var bShine = CrowdTitan.GameUI.RT("Shine", faceTop);
                bShine.anchorMin = new pc.Vec2( 0, 0.55 );
                bShine.anchorMax = new pc.Vec2( 1, 1 );
                bShine.offsetMin = new pc.Vec2( 30, 0 );
                bShine.offsetMax = new pc.Vec2( -30, -14 );
                CrowdTitan.GameUI.Img(bShine, new pc.Color( 1.0, 1.0, 1.0, 0.25 ), true);
                var bt = CrowdTitan.GameUI.Txt(this.endButton, ad ? "PLAY NOW" : (win ? "PLAY AGAIN" : "TRY AGAIN"), 96, new pc.Color( 1, 1, 1, 1 ), 0.25);
                CrowdTitan.GameUI.Stretch(bt.rectTransform$1);
                bt.outlineColor = new UnityEngine.Color32.$ctor1(10, 80, 25, 255);

                if (ad) {
                    this.endHand = CrowdTitan.GameUI.BuildHand(this.endCard);
                    this.endHand.anchoredPosition = new pc.Vec2( 220, -600 );
                    this.endHand.gameObject.SetActive(false);
                } else {
                    var keys = CrowdTitan.GameUI.Txt(this.endCard, "Keys:  1 = play    2 = ad (win)    3 = ad (fail)    R = restart", 34, new pc.Color( 1, 1, 1, 0.7 ), 0.0);
                    keys.rectTransform$1.anchoredPosition = new pc.Vec2( 0, -700 );
                }
                this.endT = 0.0;
            },
            /*CrowdTitan.GameUI.ShowEnd end.*/

            /*CrowdTitan.GameUI.Update start.*/
            Update: function (dt) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#Update", this ); }

                var $t, $t1, $t2;
                this.time += dt;
                this.UpdateBig(dt);
                this.captionPop = UnityEngine.Mathf.Min(1.0, this.captionPop + dt * 5.0);
                this.captionRT.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.3 * Math.pow(1.0 - this.captionPop, 2)) );
                $t = Bridge.getEnumerator(System.Array.init([this.crowdPill, this.mobPill, this.titanPill], CrowdTitan.GameUI.Pill));
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current;
                        p.bump = UnityEngine.Mathf.MoveTowards(p.bump, 0.0, dt * 3.5);
                        p.tint = UnityEngine.Mathf.MoveTowards(p.tint, 0.0, dt * 2.5);
                        p.shakeT = UnityEngine.Mathf.Max(0.0, p.shakeT - dt);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }

                // progress bar
                var shownP = this.progressMask.sizeDelta.x / CrowdTitan.GameUI.BarW;
                shownP = pc.math.lerp(shownP, this.progress, UnityEngine.Mathf.Min(1.0, dt * 10.0));
                this.progressMask.sizeDelta = new pc.Vec2( shownP * CrowdTitan.GameUI.BarW, CrowdTitan.GameUI.BarH );
                this.progressMarker.anchoredPosition = new pc.Vec2( shownP * CrowdTitan.GameUI.BarW, Math.abs(Math.sin(this.time * 9.0)) * 6.0 );
                $t1 = Bridge.getEnumerator(this.marks);
                try {
                    while ($t1.moveNext()) {
                        var m = $t1.Current;
                        var dot = m.dot;
                        var inner = m.inner;
                        var t = m.t;
                        var col = m.col.$clone();
                        var passed = shownP >= t;
                        inner.color = passed ? new pc.Color( 1.0, 0.95, 0.7, 1 ) : col.$clone();
                        var since = (shownP - t) * 12.0; // quick pop right when the marker passes the dot
                        var k = passed && since < 1.0 ? 1.0 + 0.6 * Math.sin(Math.max(0, Math.min(1, since)) * UnityEngine.Mathf.PI) : 1.0;
                        dot.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( k );
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }

                if (this.hintBox.gameObject.activeSelf) {
                    this.hintBox.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.06 * Math.sin(this.time * 6.0)) );
                }

                this.flashA = UnityEngine.Mathf.Max(0, this.flashA - dt * 2.2);
                this.flash.color = new pc.Color( 1, 1, 1, this.flashA );

                for (var i = (this.floaters.Count - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    var f = this.floaters.getItem(i);
                    f.life -= dt;
                    f.rise += dt * 140.0;
                    if (f.life <= 0) {
                        UnityEngine.Object.Destroy(f.t.gameObject);
                        this.floaters.removeAt(i);
                        continue;
                    }
                    var w = f.follow && !Bridge.staticEquals(this.PlayerAnchor, null) ? this.PlayerAnchor() : f.world.$clone();
                    var sp = { v : new UnityEngine.Vector3() };
                    if (!this.OnScreen(w, sp)) {
                        f.t.enabled = false;
                        continue;
                    }
                    f.t.enabled = true;
                    f.t.rectTransform$1.position = sp.v.$clone().add( pc.Vec3.UP.clone().clone().scale( f.rise ).clone().scale( this.canvas.scaleFactor ) );
                    var age = f.max - f.life;
                    f.t.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.6 * Math.pow(Math.max(0, Math.min(1, 1.0 - age * 5.0)), 2)) );
                    var c = f.t.color.$clone();
                    c.a = Math.max(0, Math.min(1, f.life / f.max * 3.0));
                    f.t.color = c.$clone();
                }

                if (UnityEngine.Object.op_Implicit(this.endCard)) {
                    var before = this.endT;
                    this.endT += dt;
                    var k1 = this.endT < 0.45 ? CrowdTitan.GameUI.EaseOutBack(this.endT / 0.45) : 1.0;
                    this.endCard.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( pc.math.lerp(0.6, 1.0, k1) );
                    this.endButton.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + 0.06 * Math.sin(this.endT * 7.0)) );
                    this.title.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, Math.sin(this.endT * 2.5) * 2.0 );
                    var rk = Math.max(0, Math.min(1, (this.endT - 0.15) / 0.3));
                    this.title.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (rk <= 0 ? 0.0 : CrowdTitan.GameUI.EaseOutBack(rk)) );
                    this.rays.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -this.endT * 25.0 );
                    this.rays.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (0.9 + 0.1 * Math.sin(this.endT * 2.0)) ).clone().scale( Math.max(0, Math.min(1, this.endT * 2.0)) );
                    if (UnityEngine.Object.op_Implicit(this.endHand)) {
                        // the finger taps the button again and again
                        var tap = ($t2 = this.endT * 1.3, $t2 - Math.floor($t2 / 1.0) * 1.0);
                        var press = tap < 0.25 ? Math.sin(tap / 0.25 * UnityEngine.Mathf.PI) : 0.0;
                        this.endHand.anchoredPosition = new pc.Vec2( 220 - press * 20, -600 - press * 25 );
                        this.endHand.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (0.85 - press * 0.1) );
                        this.endHand.gameObject.SetActive(this.endT > 1.2);
                    }
                    // stars pop in one by one
                    for (var i1 = 0; i1 < 3; i1 = (i1 + 1) | 0) {
                        var st = 0.45 + i1 * 0.28;
                        if (i1 < this.starsWon) {
                            if (before < st && this.endT >= st) {
                                !Bridge.staticEquals(this.OnStar, null) ? this.OnStar(i1) : null;
                            }
                            var sk = Math.max(0, Math.min(1, (this.endT - st) / 0.35));
                            this.stars[i1].localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (sk <= 0 ? 0 : CrowdTitan.GameUI.EaseOutBack(sk)) );
                            this.stars[i1].localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, (1.0 - sk) * 120.0 );
                        }
                    }
                    // coins count up
                    if (this.coinsWon > 0) {
                        var ck = Math.max(0, Math.min(1, (this.endT - 1.3) / 0.8));
                        var shown = Math.round(this.coinsWon * ck);
                        var s = "+" + shown;
                        if (!Bridge.referenceEquals(this.coinTxt.text, s)) {
                            this.coinTxt.text = s;
                            if (ck < 1.0) {
                                !Bridge.staticEquals(this.OnCoinTick, null) ? this.OnCoinTick() : null;
                            }
                        }
                        this.coinTxt.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1.0 + (ck > 0 && ck < 1 ? 0.12 : 0.0)) );
                    }
                }
            },
            /*CrowdTitan.GameUI.Update end.*/

            /*CrowdTitan.GameUI.OnScreen start.*/
            OnScreen: function (world, sp) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI#OnScreen", this ); }

                sp.v = this.cam.WorldToScreenPoint(world);
                return sp.v.z > 0.1;
            },
            /*CrowdTitan.GameUI.OnScreen end.*/


        }
    });
    /*CrowdTitan.GameUI end.*/

    /*CrowdTitan.GameUI+Floater start.*/
    Bridge.define("CrowdTitan.GameUI.Floater", {
        $kind: 1002,
        fields: {
            t: null,
            world: null,
            follow: false,
            life: 0,
            max: 0,
            rise: 0,
            size: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Floater#init", this ); }

                this.world = new UnityEngine.Vector3();
            }
        }
    });
    /*CrowdTitan.GameUI+Floater end.*/

    /*CrowdTitan.GameUI+Mark start.*/
    /**
     * A dot on the progress bar (t = 0..1 along the bar). Plain classes: the web compiler has no tuples.
     *
     * @public
     * @class CrowdTitan.GameUI.Mark
     */
    Bridge.define("CrowdTitan.GameUI.Mark", {
        $kind: 1004,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#getDefaultValue", this ); }
 return new CrowdTitan.GameUI.Mark(); }
            }
        },
        fields: {
            t: 0,
            col: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#init", this ); }

                this.col = new UnityEngine.Color();
            },
            $ctor1: function (t, col) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#$ctor1", this ); }

                this.$initialize();
                this.t = t;
                this.col = col.$clone();
            },
            ctor: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#getHashCode", this ); }

                var h = Bridge.addHash([1802658125, this.t, this.col]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#equals", this ); }

                if (!Bridge.is(o, CrowdTitan.GameUI.Mark)) {
                    return false;
                }
                return Bridge.equals(this.t, o.t) && Bridge.equals(this.col, o.col);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Mark#$clone", this ); }

                var s = to || new CrowdTitan.GameUI.Mark();
                s.t = this.t;
                s.col = this.col.$clone();
                return s;
            }
        }
    });
    /*CrowdTitan.GameUI+Mark end.*/

    /*CrowdTitan.GameUI+MarkDot start.*/
    Bridge.define("CrowdTitan.GameUI.MarkDot", {
        $kind: 1002,
        fields: {
            dot: null,
            inner: null,
            t: 0,
            col: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.MarkDot#init", this ); }

                this.col = new UnityEngine.Color();
            }
        }
    });
    /*CrowdTitan.GameUI+MarkDot end.*/

    /*CrowdTitan.GameUI+Pill start.*/
    Bridge.define("CrowdTitan.GameUI.Pill", {
        $kind: 1002,
        fields: {
            rt: null,
            bg: null,
            txt: null,
            pop: 0,
            last: null,
            inner: null,
            baseCol: null,
            lastValue: 0,
            tint: 0,
            shakeT: 0,
            bump: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.GameUI.Pill#init", this ); }

                this.baseCol = new UnityEngine.Color();
                this.last = "";
                this.lastValue = -2147483648;
            }
        }
    });
    /*CrowdTitan.GameUI+Pill end.*/

    /*CrowdTitan.Merger start.*/
    /**
     * Glues many small still objects into a few big meshes, so the phone draws them in a few steps
     instead of hundreds ("draw calls"). Pieces with the same material and shadow setting are glued
     together, cut into slices along the road so slices far behind the camera can still be skipped.
     Luna has no Mesh.CombineMeshes, so the vertices are copied by hand.
     *
     * @static
     * @abstract
     * @public
     * @class CrowdTitan.Merger
     */
    Bridge.define("CrowdTitan.Merger", {
        statics: {
            fields: {
                MaxVerts: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Merger#init", this ); }

                    this.MaxVerts = 65000;
                }
            },
            methods: {
                /*CrowdTitan.Merger.Merge:static start.*/
                /**
                 * Glue all active mesh renderers under root (or just the given ones). The new meshes become children of
                 root. When destroySources is true the originals are destroyed, otherwise only switched off
                 (so Undo() can bring them back).
                 *
                 * @static
                 * @public
                 * @this CrowdTitan.Merger
                 * @memberof CrowdTitan.Merger
                 * @param   {UnityEngine.Transform}                 root              
                 * @param   {number}                                slice             
                 * @param   {boolean}                               destroySources    
                 * @param   {System.Collections.Generic.IList$1}    only
                 * @return  {CrowdTitan.Merger.Result}
                 */
                Merge: function (root, slice, destroySources, only) {
if ( TRACE ) { TRACE( "CrowdTitan.Merger#Merge", this ); }

                    var $t, $t1, $t2, $t3;
                    if (only === void 0) { only = null; }
                    var sources = new (System.Collections.Generic.List$1(UnityEngine.MeshRenderer)).ctor();
                    if (only != null) {
                        $t = Bridge.getEnumerator(only, UnityEngine.GameObject);
                        try {
                            while ($t.moveNext()) {
                                var go = $t.Current;
                                var r = UnityEngine.Object.op_Implicit(go) ? go.GetComponent(UnityEngine.MeshRenderer) : null;
                                if (UnityEngine.Object.op_Implicit(r)) {
                                    sources.add(r);
                                }
                            }
                        } finally {
                            if (Bridge.is($t, System.IDisposable)) {
                                $t.System$IDisposable$Dispose();
                            }
                        }
                    } else {
                        sources.AddRange(root.GetComponentsInChildren(UnityEngine.MeshRenderer));
                    }

                    var groups = new (System.Collections.Generic.Dictionary$2(System.String,CrowdTitan.Merger.Group)).ctor();
                    var order = new (System.Collections.Generic.List$1(CrowdTitan.Merger.Group)).ctor();
                    var toRoot = root.worldToLocalMatrix.$clone();
                    var used = new (System.Collections.Generic.List$1(UnityEngine.MeshRenderer)).ctor();
                    $t1 = Bridge.getEnumerator(sources);
                    try {
                        while ($t1.moveNext()) {
                            var r1 = $t1.Current;
                            var f = r1.GetComponent(UnityEngine.MeshFilter);
                            var mesh = UnityEngine.Object.op_Implicit(f) ? f.sharedMesh : null;
                            if (!UnityEngine.Object.op_Implicit(mesh) || !UnityEngine.Object.op_Implicit(r1.sharedMaterial) || !r1.gameObject.activeSelf) {
                                continue;
                            }
                            var sliceId = slice > 0.0 ? Math.floor(r1.transform.position.z / slice) : 0;
                            var key = r1.sharedMaterial.GetInstanceID() + "/" + r1.shadowCastingMode + "/" + sliceId;
                            var mv = mesh.vertices;
                            var g = { };
                            if (!groups.tryGetValue(key, g) || ((g.v.v.Count + mv.length) | 0) > CrowdTitan.Merger.MaxVerts) {
                                g.v = ($t2 = new CrowdTitan.Merger.Group(), $t2.mat = r1.sharedMaterial, $t2.shadows = r1.shadowCastingMode, $t2);
                                groups.setItem(key, g.v);
                                order.add(g.v);
                            }
                            var m = new pc.Mat4().mul2( toRoot, r1.transform.localToWorldMatrix );
                            var nm = m.clone().invert().clone().transpose().$clone(); // normals of stretched shapes need this to keep the light right
                            var mn = mesh.normals;
                            var muv = mesh.uv;
                            var mt = mesh.triangles;
                            var start = g.v.v.Count;
                            for (var i = 0; i < mv.length; i = (i + 1) | 0) {
                                g.v.v.add(m.transformPoint( mv[i] ));
                                g.v.n.add(i < mn.length ? nm.transformVector( mn[i] ).clone().normalize().$clone() : pc.Vec3.UP.clone());
                                g.v.uv.add(i < muv.length ? muv[i].$clone() : pc.Vec2.ZERO.clone());
                            }
                            for (var i1 = 0; i1 < mt.length; i1 = (i1 + 1) | 0) {
                                g.v.t.add(((start + mt[i1]) | 0));
                            }
                            used.add(r1);
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }

                    var res = new CrowdTitan.Merger.Result();
                    var made = res.made;
                    $t2 = Bridge.getEnumerator(order);
                    try {
                        while ($t2.moveNext()) {
                            var g1 = $t2.Current;
                            var mesh1 = ($t3 = new UnityEngine.Mesh.ctor(), $t3.name = "Merged", $t3);
                            mesh1.SetVertices(g1.v);
                            mesh1.SetNormals(g1.n);
                            mesh1.SetUVs(0, g1.uv);
                            mesh1.SetTriangles(g1.t, 0);
                            mesh1.RecalculateBounds();
                            var go1 = new UnityEngine.GameObject.$ctor2("Merged " + (g1.mat.name || ""));
                            go1.transform.SetParent(root, false);
                            go1.AddComponent(UnityEngine.MeshFilter).sharedMesh = mesh1;
                            var mr = go1.AddComponent(UnityEngine.MeshRenderer);
                            mr.sharedMaterial = g1.mat;
                            mr.shadowCastingMode = g1.shadows;
                            mr.receiveShadows = true;
                            made.add(go1);
                        }
                    } finally {
                        if (Bridge.is($t2, System.IDisposable)) {
                            $t2.System$IDisposable$Dispose();
                        }
                    }
                    $t3 = Bridge.getEnumerator(used);
                    try {
                        while ($t3.moveNext()) {
                            var r2 = $t3.Current;
                            if (destroySources) {
                                UnityEngine.Object.Destroy(r2.gameObject);
                            } else {
                                r2.gameObject.SetActive(false);
                                res.sources.add(r2.gameObject);
                            }
                        }
                    } finally {
                        if (Bridge.is($t3, System.IDisposable)) {
                            $t3.System$IDisposable$Dispose();
                        }
                    }
                    return res;
                },
                /*CrowdTitan.Merger.Merge:static end.*/


            }
        }
    });
    /*CrowdTitan.Merger end.*/

    /*CrowdTitan.Merger+Group start.*/
    Bridge.define("CrowdTitan.Merger.Group", {
        $kind: 1002,
        fields: {
            mat: null,
            shadows: 0,
            v: null,
            n: null,
            uv: null,
            t: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Merger.Group#init", this ); }

                this.v = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                this.n = new (System.Collections.Generic.List$1(UnityEngine.Vector3)).ctor();
                this.uv = new (System.Collections.Generic.List$1(UnityEngine.Vector2)).ctor();
                this.t = new (System.Collections.Generic.List$1(System.Int32)).ctor();
            }
        }
    });
    /*CrowdTitan.Merger+Group end.*/

    /*CrowdTitan.Merger+Result start.*/
    /**
     * The glued result. Undo() throws the glued meshes away and shows the original pieces again.
     *
     * @public
     * @class CrowdTitan.Merger.Result
     */
    Bridge.define("CrowdTitan.Merger.Result", {
        $kind: 1002,
        fields: {
            made: null,
            sources: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Merger.Result#init", this ); }

                this.made = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
                this.sources = new (System.Collections.Generic.List$1(UnityEngine.GameObject)).ctor();
            }
        },
        methods: {
            /*CrowdTitan.Merger+Result.Undo start.*/
            Undo: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Merger.Result#Undo", this ); }

                var $t, $t1;
                $t = Bridge.getEnumerator(this.made);
                try {
                    while ($t.moveNext()) {
                        var g = $t.Current;
                        if (!UnityEngine.Object.op_Implicit(g)) {
                            continue;
                        }
                        // hide first, then remove. Don't destroy the mesh by hand: the web build may still
                        // draw it this frame, and a freed mesh crashes the graphics there.
                        g.SetActive(false);
                        UnityEngine.Object.Destroy(g);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.made.clear();
                $t1 = Bridge.getEnumerator(this.sources);
                try {
                    while ($t1.moveNext()) {
                        var s = $t1.Current;
                        if (UnityEngine.Object.op_Implicit(s)) {
                            s.SetActive(true);
                        }
                    }
                } finally {
                    if (Bridge.is($t1, System.IDisposable)) {
                        $t1.System$IDisposable$Dispose();
                    }
                }
                this.sources.clear();
            },
            /*CrowdTitan.Merger+Result.Undo end.*/


        }
    });
    /*CrowdTitan.Merger+Result end.*/

    /*CrowdTitan.MeshPool start.*/
    /**
     * Playable version of "draw many copies": Luna has no GPU instancing, so we keep a pool of
     plain mesh objects and move them every frame. Begin(), Add() for each copy, End().
     *
     * @public
     * @class CrowdTitan.MeshPool
     */
    Bridge.define("CrowdTitan.MeshPool", {
        fields: {
            root: null,
            mat: null,
            shadows: false,
            trs: null,
            filters: null,
            on: null,
            used: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.MeshPool#init", this ); }

                this.trs = new (System.Collections.Generic.List$1(UnityEngine.Transform)).ctor();
                this.filters = new (System.Collections.Generic.List$1(UnityEngine.MeshFilter)).ctor();
                this.on = new (System.Collections.Generic.List$1(System.Boolean)).ctor();
            },
            ctor: function (name, mat, shadows) {
if ( TRACE ) { TRACE( "CrowdTitan.MeshPool#ctor", this ); }

                this.$initialize();
                this.root = new UnityEngine.GameObject.$ctor2(name).transform;
                this.mat = mat;
                this.shadows = shadows;
            }
        },
        methods: {
            /*CrowdTitan.MeshPool.Begin start.*/
            Begin: function () {
if ( TRACE ) { TRACE( "CrowdTitan.MeshPool#Begin", this ); }

                this.used = 0;
            },
            /*CrowdTitan.MeshPool.Begin end.*/

            /*CrowdTitan.MeshPool.Add start.*/
            Add: function (mesh, pos, rot, scale) {
if ( TRACE ) { TRACE( "CrowdTitan.MeshPool#Add", this ); }

                if (this.used === this.trs.Count) {
                    var go = new UnityEngine.GameObject.$ctor2("Guy");
                    go.transform.SetParent(this.root, false);
                    var f = go.AddComponent(UnityEngine.MeshFilter);
                    var r = go.AddComponent(UnityEngine.MeshRenderer);
                    r.sharedMaterial = this.mat;
                    r.shadowCastingMode = this.shadows ? UnityEngine.Rendering.ShadowCastingMode.On : UnityEngine.Rendering.ShadowCastingMode.Off;
                    r.receiveShadows = true;
                    this.trs.add(go.transform);
                    this.filters.add(f);
                    this.on.add(true);
                }
                var t = this.trs.getItem(this.used);
                if (!Bridge.referenceEquals(this.filters.getItem(this.used).sharedMesh, mesh)) {
                    this.filters.getItem(this.used).sharedMesh = mesh;
                }
                t.SetPositionAndRotation(pos, rot);
                t.localScale = scale.$clone();
                if (!this.on.getItem(this.used)) {
                    this.on.setItem(this.used, true);
                    t.gameObject.SetActive(true);
                }
                this.used = (this.used + 1) | 0;
            },
            /*CrowdTitan.MeshPool.Add end.*/

            /*CrowdTitan.MeshPool.End start.*/
            End: function () {
if ( TRACE ) { TRACE( "CrowdTitan.MeshPool#End", this ); }

                for (var i = this.used; i < this.trs.Count; i = (i + 1) | 0) {
                    if (this.on.getItem(i)) {
                        this.on.setItem(i, false);
                        this.trs.getItem(i).gameObject.SetActive(false);
                    }
                }
            },
            /*CrowdTitan.MeshPool.End end.*/


        }
    });
    /*CrowdTitan.MeshPool end.*/

    /*CrowdTitan.Sfx start.*/
    /**
     * Makes simple game sounds from math (no audio files) and plays them.
     *
     * @public
     * @class CrowdTitan.Sfx
     * @augments UnityEngine.MonoBehaviour
     */
    Bridge.define("CrowdTitan.Sfx", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                SR: 0,
                Rate: 0,
                /**
                 * Editor bake: when set, every sound is computed and handed here (name, samples) instead of loaded.
                 *
                 * @static
                 * @public
                 * @memberof CrowdTitan.Sfx
                 * @type System.Action
                 */
                Capture: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#init", this ); }

                    this.SR = 44100;
                    this.Rate = 44100;
                }
            },
            methods: {
                /*CrowdTitan.Sfx.Sweep:static start.*/
                Sweep: function (t, f0, f1, dur) {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#Sweep", this ); }

                    return 6.28318548 * (f0 * t + (f1 - f0) * t * t / (2 * dur));
                },
                /*CrowdTitan.Sfx.Sweep:static end.*/

                /*CrowdTitan.Sfx.Make:static start.*/
                Make: function (name, dur, f) {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#Make", this ); }

                    if (Bridge.staticEquals(CrowdTitan.Sfx.Capture, null)) {
                        var baked = UnityEngine.Resources.Load(UnityEngine.AudioClip, "Audio/" + (name || ""));
                        if (UnityEngine.Object.op_Implicit(baked)) {
                            return baked;
                        }
                    }
                    var n = Bridge.Int.clip32(dur * CrowdTitan.Sfx.SR);
                    var d = System.Array.init(n, 0, System.Single);
                    for (var i = 0; i < n; i = (i + 1) | 0) {
                        var t = i / 44100.0;
                        var fade = Math.max(0, Math.min(1, (dur - t) * 60.0)); // no click at the end
                        d[i] = Math.max(-1.0, Math.min(f(t) * fade, 1.0));
                    }
                    if (!Bridge.staticEquals(CrowdTitan.Sfx.Capture, null)) {
                        CrowdTitan.Sfx.Capture(name, d);
                        return null;
                    }
                    return null; // never here: the web build loads the saved .wav files
                },
                /*CrowdTitan.Sfx.Make:static end.*/


            }
        },
        fields: {
            pool: null,
            next: 0,
            lastTick: 0,
            pop: null,
            tick: null,
            whoosh: null,
            boom: null,
            hit: null,
            smash: null,
            win: null,
            lose: null,
            roar: null,
            coin: null,
            shatter: null,
            step: null
        },
        methods: {
            /*CrowdTitan.Sfx.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#Awake", this ); }

                this.pool = System.Array.init(12, null, UnityEngine.AudioSource);
                for (var i = 0; i < this.pool.length; i = (i + 1) | 0) {
                    this.pool[i] = this.gameObject.AddComponent(UnityEngine.AudioSource);
                    this.pool[i].playOnAwake = false;
                }
                this.MakeAll();
            },
            /*CrowdTitan.Sfx.Awake end.*/

            /*CrowdTitan.Sfx.MakeAll start.*/
            /**
             * Builds every sound. Playable: each sound was saved once as a .wav (menu Crowd Titan &gt; Bake Playable Assets)
             and is loaded from Resources/Audio, because the web build can't make sounds from math.
             *
             * @instance
             * @public
             * @this CrowdTitan.Sfx
             * @memberof CrowdTitan.Sfx
             * @return  {void}
             */
            MakeAll: function () {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#MakeAll", this ); }

                var Noise = null;
                var rng = new System.Random.$ctor1(3);


                this.pop = CrowdTitan.Sfx.Make("pop", 0.14, function (t) {
                    return Math.sin(CrowdTitan.Sfx.Sweep(t, 520, 1250, 0.14)) * UnityEngine.Mathf.Exp(-t * 26) * 0.55;
                });
                this.tick = CrowdTitan.Sfx.Make("tick", 0.05, function (t) {
                    var $t;
                    return ($t = Math.sin(10681.415 * t), ($t === 0 ? 1 : Math.sign($t))) * UnityEngine.Mathf.Exp(-t * 90) * 0.18;
                });

                var lp = 0;
                Noise = function () {
                    return rng.NextDouble() * 2 - 1;
                };
                this.whoosh = CrowdTitan.Sfx.Make("whoosh", 1.1, function (t) {
                    var a = pc.math.lerp(0.02, 0.35, t / 1.1);
                    lp += (Noise() - lp) * a;
                    var env = Math.pow(Math.sin(UnityEngine.Mathf.PI * Math.max(0, Math.min(1, t / 1.1))), 2);
                    return lp * env * 1.6 + Math.sin(CrowdTitan.Sfx.Sweep(t, 180, 900, 1.1)) * env * 0.12;
                });

                this.boom = CrowdTitan.Sfx.Make("boom", 0.9, function (t) {
                    return Math.sin(CrowdTitan.Sfx.Sweep(t, 120, 32, 0.9)) * UnityEngine.Mathf.Exp(-t * 4.0) * 0.9 + Noise() * UnityEngine.Mathf.Exp(-t * 14) * 0.35;
                });

                this.hit = CrowdTitan.Sfx.Make("hit", 0.25, function (t) {
                    return Math.sin(CrowdTitan.Sfx.Sweep(t, 240, 60, 0.25)) * UnityEngine.Mathf.Exp(-t * 14) * 0.8 + Noise() * UnityEngine.Mathf.Exp(-t * 35) * 0.45;
                });

                var lp2 = 0;
                this.smash = CrowdTitan.Sfx.Make("smash", 0.7, function (t) {
                    var $t;
                    lp2 += (Noise() - lp2) * 0.35;
                    var crack = (($t = t * 23.0, $t - Math.floor($t / 1.0) * 1.0) < 0.08 ? Noise() : 0.0) * UnityEngine.Mathf.Exp(-t * 4);
                    return lp2 * UnityEngine.Mathf.Exp(-t * 6) * 0.9 + crack * 0.5;
                });

                var up = System.Array.init([
                    523.25, 
                    659.25, 
                    783.99, 
                    1046.5
                ], System.Single);
                this.win = CrowdTitan.Sfx.Make("win", 0.8, function (t) {
                    var n = UnityEngine.Mathf.Min(3, Bridge.Int.clip32(t / 0.11));
                    var lt = t - n * 0.11;
                    var f = up[n];
                    var env = n < 3 ? UnityEngine.Mathf.Exp(-lt * 10) : UnityEngine.Mathf.Exp(-lt * 3.5);
                    var ph = 6.28318548 * f * t;
                    return (Math.sin(ph) + 0.3 * Math.sin(3 * ph)) * env * 0.35;
                });

                var down = System.Array.init([
                    392.0, 
                    329.6, 
                    261.6
                ], System.Single);
                this.lose = CrowdTitan.Sfx.Make("lose", 0.9, function (t) {
                    var $t;
                    var n = UnityEngine.Mathf.Min(2, Bridge.Int.clip32(t / 0.22));
                    var lt = t - n * 0.22;
                    var f = down[n] * (1 + 0.012 * Math.sin(t * 40));
                    var env = n < 2 ? UnityEngine.Mathf.Exp(-lt * 6) : UnityEngine.Mathf.Exp(-lt * 2.5);
                    return (($t = f * t, $t - Math.floor($t / 1.0) * 1.0) * 2 - 1) * env * 0.22;
                });

                this.coin = CrowdTitan.Sfx.Make("coin", 0.35, function (t) {
                    var f = t < 0.07 ? 988.0 : 1318.5;
                    var lt = t < 0.07 ? t : t - 0.07;
                    return (Math.sin(6.28318548 * f * t) + 0.25 * Math.sin(12.566371 * f * t)) * UnityEngine.Mathf.Exp(-lt * 12.0) * 0.3;
                });

                this.shatter = CrowdTitan.Sfx.Make("shatter", 0.45, function (t) {
                    var $t;
                    var n = Noise();
                    var tinkle = Math.sin(6.28318548 * (2400 + 900 * Math.sin(t * 70)) * t) * (($t = t * 31.0, $t - Math.floor($t / 1.0) * 1.0) < 0.12 ? 1.0 : 0.0);
                    return (n * 0.5 * UnityEngine.Mathf.Exp(-t * 16) + tinkle * 0.25 * UnityEngine.Mathf.Exp(-t * 6));
                });

                var lp4 = 0;
                this.step = CrowdTitan.Sfx.Make("step", 0.25, function (t) {
                    lp4 += (Noise() - lp4) * 0.08;
                    return (Math.sin(CrowdTitan.Sfx.Sweep(t, 90, 40, 0.25)) * 0.8 + lp4 * 0.8) * UnityEngine.Mathf.Exp(-t * 18);
                });

                var lp3 = 0;
                this.roar = CrowdTitan.Sfx.Make("roar", 1.2, function (t) {
                    var $t;
                    var saw = ($t = (75 + 10 * Math.sin(t * 13)) * t, $t - Math.floor($t / 1.0) * 1.0) * 2 - 1;
                    lp3 += (saw * 0.6 + Noise() * 0.5 - lp3) * 0.12;
                    var env = Math.max(0, Math.min(1, t * 6)) * UnityEngine.Mathf.Exp(-UnityEngine.Mathf.Max(0, t - 0.6) * 5);
                    return lp3 * env * 1.4;
                });
            },
            /*CrowdTitan.Sfx.MakeAll end.*/

            /*CrowdTitan.Sfx.Play start.*/
            Play: function (c, vol, pitch) {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#Play", this ); }

                if (vol === void 0) { vol = 1.0; }
                if (pitch === void 0) { pitch = 1.0; }
                if (!UnityEngine.Object.op_Implicit(c)) {
                    return;
                }
                var s = this.pool[Bridge.identity(this.next, ((this.next = (this.next + 1) | 0))) % this.pool.length];
                s.pitch = pitch;
                s.PlayOneShot$1(c, vol);
            },
            /*CrowdTitan.Sfx.Play end.*/

            /*CrowdTitan.Sfx.Tick start.*/
            /**
             * Rate-limited little tick for counting up/down.
             *
             * @instance
             * @public
             * @this CrowdTitan.Sfx
             * @memberof CrowdTitan.Sfx
             * @param   {number}    pitch
             * @return  {void}
             */
            Tick: function (pitch) {
if ( TRACE ) { TRACE( "CrowdTitan.Sfx#Tick", this ); }

                if (pitch === void 0) { pitch = 1.0; }
                if (UnityEngine.Time.unscaledTime - this.lastTick < 0.045) {
                    return;
                }
                this.lastTick = UnityEngine.Time.unscaledTime;
                this.Play(this.tick, 0.6, pitch);
            },
            /*CrowdTitan.Sfx.Tick end.*/


        }
    });
    /*CrowdTitan.Sfx end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","TMPro","System.Collections.Generic","CrowdTitan","System.Collections","UnityEngine.UI","UnityEngine.Rendering"];

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*CrowdTitan.Art start.*/
    $m("CrowdTitan.Art", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":1,"n":"Baked","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0}],"sn":"Baked","rt":$n[1].Sprite,"p":[$n[0].String]},{"a":2,"n":"Box","is":true,"t":8,"pi":[{"n":"size","pt":$n[1].Vector3,"ps":0},{"n":"tile","pt":$n[0].Single,"ps":1}],"sn":"Box","rt":$n[1].Mesh,"p":[$n[1].Vector3,$n[0].Single]},{"a":1,"n":"Fbm","is":true,"t":8,"pi":[{"n":"u","pt":$n[0].Single,"ps":0},{"n":"v","pt":$n[0].Single,"ps":1},{"n":"seed","pt":$n[0].Int32,"ps":2}],"sn":"Fbm","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Glass","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0}],"sn":"Glass","rt":$n[1].Material,"p":[$n[1].Color]},{"a":1,"n":"Hash","is":true,"t":8,"pi":[{"n":"x","pt":$n[0].Int32,"ps":0},{"n":"y","pt":$n[0].Int32,"ps":1},{"n":"seed","pt":$n[0].Int32,"ps":2}],"sn":"Hash","rt":$n[0].Single,"p":[$n[0].Int32,$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Inside","is":true,"t":8,"pi":[{"n":"poly","pt":System.Array.type(UnityEngine.Vector2),"ps":0},{"n":"p","pt":$n[1].Vector2,"ps":1}],"sn":"Inside","rt":$n[0].Boolean,"p":[System.Array.type(UnityEngine.Vector2),$n[1].Vector2],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"K","is":true,"t":8,"pi":[{"n":"f","pt":$n[0].Single,"ps":0}],"sn":"K","rt":$n[0].String,"p":[$n[0].Single]},{"a":1,"n":"K","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0}],"sn":"K$1","rt":$n[0].String,"p":[$n[1].Color]},{"a":2,"n":"Lit","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0},{"n":"smooth","dv":0.3,"o":true,"pt":$n[0].Single,"ps":1},{"n":"emission","dv":0.0,"o":true,"pt":$n[0].Single,"ps":2}],"sn":"Lit","rt":$n[1].Material,"p":[$n[1].Color,$n[0].Single,$n[0].Single]},{"a":2,"n":"MakeCircle","is":true,"t":8,"pi":[{"n":"isRing","pt":$n[0].Boolean,"ps":0}],"sn":"MakeCircle","rt":$n[1].Sprite,"p":[$n[0].Boolean]},{"a":2,"n":"MakeRays","is":true,"t":8,"sn":"MakeRays","rt":$n[1].Sprite},{"a":2,"n":"MakeRoundBox","is":true,"t":8,"sn":"MakeRoundBox","rt":$n[1].Sprite},{"a":2,"n":"MakeStar","is":true,"t":8,"sn":"MakeStar","rt":$n[1].Sprite},{"a":2,"n":"MakeVGradient","is":true,"t":8,"sn":"MakeVGradient","rt":$n[1].Sprite},{"a":2,"n":"MakeVignette","is":true,"t":8,"sn":"MakeVignette","rt":$n[1].Sprite},{"a":2,"n":"Metal","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0},{"n":"smooth","dv":0.75,"o":true,"pt":$n[0].Single,"ps":1},{"n":"metallic","dv":0.7,"o":true,"pt":$n[0].Single,"ps":2},{"n":"emission","dv":0.0,"o":true,"pt":$n[0].Single,"ps":3}],"sn":"Metal","rt":$n[1].Material,"p":[$n[1].Color,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"NewMat","is":true,"t":8,"pi":[{"n":"template","pt":$n[0].String,"ps":0}],"sn":"NewMat","rt":$n[1].Material,"p":[$n[0].String]},{"a":1,"n":"Noise","is":true,"t":8,"pi":[{"n":"x","pt":$n[0].Single,"ps":0},{"n":"y","pt":$n[0].Single,"ps":1},{"n":"p","pt":$n[0].Int32,"ps":2},{"n":"seed","pt":$n[0].Int32,"ps":3}],"sn":"Noise","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single,$n[0].Int32,$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"PrimMesh","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].PrimitiveType,"ps":0}],"sn":"PrimMesh","rt":$n[1].Mesh,"p":[$n[1].PrimitiveType]},{"a":2,"n":"Stone","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0},{"n":"kind","pt":$n[0].String,"ps":1},{"n":"smooth","dv":0.15,"o":true,"pt":$n[0].Single,"ps":2}],"sn":"Stone","rt":$n[1].Material,"p":[$n[1].Color,$n[0].String,$n[0].Single]},{"a":2,"n":"StoneTex","is":true,"t":8,"pi":[{"n":"kind","pt":$n[0].String,"ps":0}],"sn":"StoneTex","rt":$n[1].Texture2D,"p":[$n[0].String]},{"a":2,"n":"Web","is":true,"t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0},{"n":"stone","dv":false,"o":true,"pt":$n[0].Boolean,"ps":1}],"sn":"Web","rt":$n[1].Color,"p":[$n[1].Color,$n[0].Boolean]},{"a":2,"n":"BoxSprite","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_BoxSprite","t":8,"rt":$n[1].Sprite,"fg":"BoxSprite","is":true},"fn":"BoxSprite"},{"a":2,"n":"Font","is":true,"t":16,"rt":$n[2].TMP_FontAsset,"g":{"a":2,"n":"get_Font","t":8,"rt":$n[2].TMP_FontAsset,"fg":"Font","is":true},"fn":"Font"},{"a":1,"n":"LitShader","is":true,"t":16,"rt":$n[1].Shader,"g":{"a":1,"n":"get_LitShader","t":8,"rt":$n[1].Shader,"fg":"LitShader","is":true},"fn":"LitShader"},{"a":2,"n":"LowSphere","is":true,"t":16,"rt":$n[1].Mesh,"g":{"a":2,"n":"get_LowSphere","t":8,"rt":$n[1].Mesh,"fg":"LowSphere","is":true},"fn":"LowSphere"},{"a":2,"n":"Rays","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_Rays","t":8,"rt":$n[1].Sprite,"fg":"Rays","is":true},"fn":"Rays"},{"a":2,"n":"Ring","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_Ring","t":8,"rt":$n[1].Sprite,"fg":"Ring","is":true},"fn":"Ring"},{"a":2,"n":"Round","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_Round","t":8,"rt":$n[1].Sprite,"fg":"Round","is":true},"fn":"Round"},{"a":2,"n":"Star","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_Star","t":8,"rt":$n[1].Sprite,"fg":"Star","is":true},"fn":"Star"},{"a":2,"n":"VGradient","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_VGradient","t":8,"rt":$n[1].Sprite,"fg":"VGradient","is":true},"fn":"VGradient"},{"a":2,"n":"Vignette","is":true,"t":16,"rt":$n[1].Sprite,"g":{"a":2,"n":"get_Vignette","t":8,"rt":$n[1].Sprite,"fg":"Vignette","is":true},"fn":"Vignette"},{"a":2,"n":"Bake","is":true,"t":4,"rt":$n[0].Boolean,"sn":"Bake","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"box","is":true,"t":4,"rt":$n[1].Sprite,"sn":"box"},{"a":1,"n":"boxes","is":true,"t":4,"rt":$n[3].Dictionary$2(UnityEngine.Vector4,UnityEngine.Mesh),"sn":"boxes","ro":true},{"a":1,"n":"cache","is":true,"t":4,"rt":$n[3].Dictionary$2(System.String,UnityEngine.Material),"sn":"cache","ro":true},{"a":1,"n":"font","is":true,"t":4,"rt":$n[2].TMP_FontAsset,"sn":"font"},{"a":1,"n":"guy","is":true,"t":4,"rt":$n[1].Mesh,"sn":"guy"},{"a":1,"n":"litShader","is":true,"t":4,"rt":$n[1].Shader,"sn":"litShader"},{"a":1,"n":"lowSphere","is":true,"t":4,"rt":$n[1].Mesh,"sn":"lowSphere"},{"a":1,"n":"prims","is":true,"t":4,"rt":$n[3].Dictionary$2(UnityEngine.PrimitiveType,UnityEngine.Mesh),"sn":"prims","ro":true},{"a":1,"n":"rays","is":true,"t":4,"rt":$n[1].Sprite,"sn":"rays"},{"a":1,"n":"ring","is":true,"t":4,"rt":$n[1].Sprite,"sn":"ring"},{"a":1,"n":"round","is":true,"t":4,"rt":$n[1].Sprite,"sn":"round"},{"a":1,"n":"star","is":true,"t":4,"rt":$n[1].Sprite,"sn":"star"},{"a":1,"n":"texCache","is":true,"t":4,"rt":$n[3].Dictionary$2(System.String,UnityEngine.Texture2D),"sn":"texCache","ro":true},{"a":1,"n":"vgrad","is":true,"t":4,"rt":$n[1].Sprite,"sn":"vgrad"},{"a":1,"n":"vignette","is":true,"t":4,"rt":$n[1].Sprite,"sn":"vignette"}]}; }, $n);
    /*CrowdTitan.Art end.*/

    /*CrowdTitan.CharacterSet start.*/
    $m("CrowdTitan.CharacterSet", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Load","is":true,"t":8,"sn":"Load","rt":$n[4].CharacterSet},{"at":[new UnityEngine.HeaderAttribute("Materials")],"a":2,"n":"blue","t":4,"rt":$n[1].Material,"sn":"blue"},{"at":[new UnityEngine.HeaderAttribute("Materials")],"a":2,"n":"boss","t":4,"rt":$n[1].Material,"sn":"boss"},{"a":2,"n":"bossController","t":4,"rt":$n[1].RuntimeAnimatorController,"sn":"bossController"},{"a":2,"n":"bossHeight","t":4,"rt":$n[0].Single,"sn":"bossHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"bossPrefab","t":4,"rt":$n[1].GameObject,"sn":"bossPrefab"},{"at":[new UnityEngine.HeaderAttribute("Font")],"a":2,"n":"font","t":4,"rt":$n[1].Font,"sn":"font"},{"at":[new UnityEngine.HeaderAttribute("Materials")],"a":2,"n":"red","t":4,"rt":$n[1].Material,"sn":"red"},{"a":2,"n":"runCycleSeconds","t":4,"rt":$n[0].Single,"sn":"runCycleSeconds","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Crowd (flip-book run cycle, baked from a rigged model)")],"a":2,"n":"runFrames","t":4,"rt":System.Array.type(UnityEngine.Mesh),"sn":"runFrames"},{"at":[new UnityEngine.HeaderAttribute("Materials")],"a":2,"n":"titan","t":4,"rt":$n[1].Material,"sn":"titan"},{"a":2,"n":"titanController","t":4,"rt":$n[1].RuntimeAnimatorController,"sn":"titanController"},{"a":2,"n":"titanGold","t":4,"rt":$n[1].Texture,"sn":"titanGold"},{"a":2,"n":"titanHeight","t":4,"rt":$n[0].Single,"sn":"titanHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Titan and boss (real animated rigs)")],"a":2,"n":"titanPrefab","t":4,"rt":$n[1].GameObject,"sn":"titanPrefab"},{"at":[new UnityEngine.TooltipAttribute("Height of the baked crowd mesh at scale 1.")],"a":2,"n":"unitHeight","t":4,"rt":$n[0].Single,"sn":"unitHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CharacterSet end.*/

    /*CrowdTitan.CrowdTitanGame start.*/
    $m("CrowdTitan.CrowdTitanGame", function () { return {"nested":[$n[4].CrowdTitanGame.Phase,$n[4].CrowdTitanGame.Opt,$n[4].CrowdTitanGame.Gate,$n[4].CrowdTitanGame.Mob,$n[4].CrowdTitanGame.BonusWall,$n[4].CrowdTitanGame.Wall,$n[4].CrowdTitanGame.Boss,$n[4].CrowdTitanGame.Unit,$n[4].CrowdTitanGame.Charger,$n[4].CrowdTitanGame.Dying,$n[4].CrowdTitanGame.Flyer,$n[4].CrowdTitanGame.Rig,$n[4].CrowdTitanGame.Debris],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AdTimer","t":8,"sn":"AdTimer","rt":$n[0].Void},{"a":1,"n":"AddGate","t":8,"pi":[{"n":"z","pt":$n[0].Single,"ps":0},{"n":"l","pt":$n[4].CrowdTitanGame.Opt,"ps":1},{"n":"r","pt":$n[4].CrowdTitanGame.Opt,"ps":2},{"n":"win","pt":$n[0].Char,"ps":3},{"n":"fail","pt":$n[0].Char,"ps":4},{"n":"h","dv":1.0,"o":true,"pt":$n[0].Single,"ps":5}],"sn":"AddGate","rt":$n[0].Void,"p":[$n[0].Single,$n[4].CrowdTitanGame.Opt,$n[4].CrowdTitanGame.Opt,$n[0].Char,$n[0].Char,$n[0].Single]},{"a":1,"n":"AllPastWall","t":8,"sn":"AllPastWall","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"AnimateObjects","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"AnimateObjects","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"ApplyGate","t":8,"pi":[{"n":"o","pt":$n[4].CrowdTitanGame.Opt,"ps":0}],"sn":"ApplyGate","rt":$n[0].Void,"p":[$n[4].CrowdTitanGame.Opt]},{"a":1,"n":"AssignSlots","t":8,"pi":[{"n":"list","pt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"ps":0},{"n":"c","pt":$n[1].Vector2,"ps":1},{"n":"xs","pt":$n[0].Single,"ps":2},{"n":"zSign","pt":$n[0].Single,"ps":3}],"sn":"AssignSlots","rt":$n[0].Void,"p":[$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),$n[1].Vector2,$n[0].Single,$n[0].Single]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BackToRun","t":8,"sn":"BackToRun","rt":$n[5].IEnumerator},{"a":1,"n":"BecomeMega","t":8,"sn":"BecomeMega","rt":$n[0].Void},{"a":1,"n":"BecomeTitan","t":8,"sn":"BecomeTitan","rt":$n[0].Void},{"a":1,"n":"Block","is":true,"t":8,"pi":[{"n":"parent","pt":$n[1].Transform,"ps":0},{"n":"pos","pt":$n[1].Vector3,"ps":1},{"n":"size","pt":$n[1].Vector3,"ps":2},{"n":"m","pt":$n[1].Material,"ps":3},{"n":"tile","pt":$n[0].Single,"ps":4},{"n":"collider","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"Block","rt":$n[1].GameObject,"p":[$n[1].Transform,$n[1].Vector3,$n[1].Vector3,$n[1].Material,$n[0].Single,$n[0].Boolean]},{"a":1,"n":"BossBelly","t":8,"sn":"BossBelly","rt":$n[0].Single,"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"BreakBonus","t":8,"pi":[{"n":"w","pt":$n[4].CrowdTitanGame.BonusWall,"ps":0}],"sn":"BreakBonus","rt":$n[0].Void,"p":[$n[4].CrowdTitanGame.BonusWall]},{"a":1,"n":"BuildBonusWall","t":8,"pi":[{"n":"z","pt":$n[0].Single,"ps":0},{"n":"mult","pt":$n[0].Single,"ps":1},{"n":"hp","pt":$n[0].Int32,"ps":2},{"n":"col","pt":$n[1].Color,"ps":3}],"sn":"BuildBonusWall","rt":$n[4].CrowdTitanGame.BonusWall,"p":[$n[0].Single,$n[0].Single,$n[0].Int32,$n[1].Color]},{"a":1,"n":"BuildBoss","t":8,"pi":[{"n":"z","pt":$n[0].Single,"ps":0},{"n":"hp","pt":$n[0].Int32,"ps":1}],"sn":"BuildBoss","rt":$n[4].CrowdTitanGame.Boss,"p":[$n[0].Single,$n[0].Int32]},{"a":1,"n":"BuildLevel","t":8,"sn":"BuildLevel","rt":$n[0].Void},{"a":1,"n":"BuildShockwave","t":8,"sn":"BuildShockwave","rt":$n[0].Void},{"a":1,"n":"BuildTitan","t":8,"sn":"BuildTitan","rt":$n[0].Void},{"a":1,"n":"BuildWall","t":8,"pi":[{"n":"z","pt":$n[0].Single,"ps":0}],"sn":"BuildWall","rt":$n[4].CrowdTitanGame.Wall,"p":[$n[0].Single]},{"a":1,"n":"BuildWorld","t":8,"sn":"BuildWorld","rt":$n[0].Void},{"a":1,"n":"Caption","t":8,"sn":"Caption","rt":$n[0].String},{"a":1,"n":"Cta","is":true,"t":8,"sn":"Cta","rt":$n[0].Void},{"a":1,"n":"Draw","t":8,"sn":"Draw","rt":$n[0].Void},{"a":1,"n":"EaseOutElastic","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"EaseOutElastic","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Explode","t":8,"pi":[{"n":"b","pt":$n[1].GameObject,"ps":0},{"n":"speed","pt":$n[0].Single,"ps":1},{"n":"center","pt":$n[1].Vector3,"ps":2},{"n":"radius","pt":$n[0].Single,"ps":3},{"n":"upMod","pt":$n[0].Single,"ps":4},{"n":"spinAmount","pt":$n[0].Single,"ps":5},{"n":"life","pt":$n[0].Single,"ps":6}],"sn":"Explode","rt":$n[0].Void,"p":[$n[1].GameObject,$n[0].Single,$n[1].Vector3,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"Fade","is":true,"t":8,"pi":[{"n":"a","pt":$n[1].Animator,"ps":0},{"n":"state","pt":$n[0].String,"ps":1},{"n":"blend","pt":$n[0].Single,"ps":2},{"n":"offset","pt":$n[0].Single,"ps":3}],"sn":"Fade","rt":$n[0].Void,"p":[$n[1].Animator,$n[0].String,$n[0].Single,$n[0].Single]},{"a":1,"n":"FlyBoss","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"FlyBoss","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"GlueGate","is":true,"t":8,"pi":[{"n":"g","pt":$n[4].CrowdTitanGame.Gate,"ps":0},{"n":"glue","pt":$n[0].Boolean,"ps":1}],"sn":"GlueGate","rt":$n[0].Void,"p":[$n[4].CrowdTitanGame.Gate,$n[0].Boolean]},{"a":1,"n":"GrowTitanGates","t":8,"sn":"GrowTitanGates","rt":$n[0].Void},{"a":1,"n":"HandleKeys","t":8,"sn":"HandleKeys","rt":$n[0].Void},{"a":1,"n":"Kick","t":8,"sn":"Kick","rt":$n[0].Void},{"a":1,"n":"KickFoot","t":8,"sn":"KickFoot","rt":$n[1].Vector3},{"a":1,"n":"KillFront","t":8,"pi":[{"n":"list","pt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"ps":0},{"n":"red","pt":$n[0].Boolean,"ps":1},{"n":"effects","pt":$n[0].Boolean,"ps":2}],"sn":"KillFront","rt":$n[1].Vector3,"p":[$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),$n[0].Boolean,$n[0].Boolean]},{"a":1,"n":"KillPlayer","t":8,"sn":"KillPlayer","rt":$n[0].Void},{"a":1,"n":"Land","t":8,"sn":"Land","rt":$n[0].Void},{"a":1,"n":"Layout","t":8,"pi":[{"n":"list","pt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"ps":0},{"n":"c","pt":$n[1].Vector2,"ps":1},{"n":"xs","pt":$n[0].Single,"ps":2},{"n":"fwd","pt":$n[0].Single,"ps":3},{"n":"dt","pt":$n[0].Single,"ps":4},{"n":"zSign","pt":$n[0].Single,"ps":5},{"n":"lastCount","ref":true,"pt":$n[0].Int32,"ps":6}],"sn":"Layout","rt":$n[0].Void,"p":[$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),$n[1].Vector2,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Int32]},{"a":1,"n":"Lose","t":8,"pi":[{"n":"why","pt":$n[0].String,"ps":0}],"sn":"Lose","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"MoveUnits","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1},{"n":"advance","pt":$n[0].Single,"ps":2}],"sn":"MoveUnits","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"MultText","is":true,"t":8,"pi":[{"n":"m","pt":$n[0].Single,"ps":0}],"sn":"MultText","rt":$n[0].String,"p":[$n[0].Single]},{"a":1,"n":"Offset","is":true,"t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0}],"sn":"Offset","rt":$n[1].Vector2,"p":[$n[0].Int32]},{"a":1,"n":"Pop","t":8,"pi":[{"n":"at","pt":$n[1].Vector3,"ps":0},{"n":"red","pt":$n[0].Boolean,"ps":1}],"sn":"Pop","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Boolean]},{"a":1,"n":"Prim","is":true,"t":8,"pi":[{"n":"t","pt":$n[1].PrimitiveType,"ps":0},{"n":"parent","pt":$n[1].Transform,"ps":1},{"n":"pos","pt":$n[1].Vector3,"ps":2},{"n":"scale","pt":$n[1].Vector3,"ps":3},{"n":"m","pt":$n[1].Material,"ps":4},{"n":"collider","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"Prim","rt":$n[1].GameObject,"p":[$n[1].PrimitiveType,$n[1].Transform,$n[1].Vector3,$n[1].Vector3,$n[1].Material,$n[0].Boolean]},{"a":1,"n":"RedTarget","t":8,"pi":[{"n":"u","pt":$n[4].CrowdTitanGame.Unit,"ps":0}],"sn":"RedTarget","rt":$n[1].Vector3,"p":[$n[4].CrowdTitanGame.Unit]},{"a":1,"n":"Restart","is":true,"t":8,"sn":"Restart","rt":$n[0].Void},{"a":1,"n":"Separate","t":8,"sn":"Separate","rt":$n[0].Void},{"a":1,"n":"SetEmission","t":8,"pi":[{"n":"rs","pt":System.Array.type(UnityEngine.Renderer),"ps":0},{"n":"c","pt":$n[1].Color,"ps":1}],"sn":"SetEmission","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Renderer),$n[1].Color]},{"a":1,"n":"SetGateHeight","t":8,"pi":[{"n":"g","pt":$n[4].CrowdTitanGame.Gate,"ps":0},{"n":"H","pt":$n[0].Single,"ps":1}],"sn":"SetGateHeight","rt":$n[0].Void,"p":[$n[4].CrowdTitanGame.Gate,$n[0].Single]},{"a":1,"n":"Shatter","is":true,"t":8,"pi":[{"n":"whole","pt":$n[4].Merger.Result,"ps":0},{"n":"bricks","pt":$n[3].List$1(UnityEngine.GameObject),"ps":1}],"sn":"Shatter","rt":$n[0].Void,"p":[$n[4].Merger.Result,$n[3].List$1(UnityEngine.GameObject)]},{"a":1,"n":"ShowEndOnce","t":8,"pi":[{"n":"win","pt":$n[0].Boolean,"ps":0}],"sn":"ShowEndOnce","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"SmashWall","t":8,"sn":"SmashWall","rt":$n[0].Void},{"a":1,"n":"SpawnRig","is":true,"t":8,"pi":[{"n":"prefab","pt":$n[1].GameObject,"ps":0},{"n":"ctrl","pt":$n[1].RuntimeAnimatorController,"ps":1},{"n":"mat","pt":$n[1].Material,"ps":2},{"n":"parent","pt":$n[1].Transform,"ps":3},{"n":"rs","out":true,"pt":System.Array.type(UnityEngine.Renderer),"ps":4}],"sn":"SpawnRig","rt":$n[1].Animator,"p":[$n[1].GameObject,$n[1].RuntimeAnimatorController,$n[1].Material,$n[1].Transform,System.Array.type(UnityEngine.Renderer)]},{"a":1,"n":"SpawnSquadRig","t":8,"pi":[{"n":"k","pt":$n[0].Int32,"ps":0},{"n":"delay","pt":$n[0].Single,"ps":1}],"sn":"SpawnSquadRig","rt":$n[0].Void,"p":[$n[0].Int32,$n[0].Single]},{"a":1,"n":"SquadPos","t":8,"pi":[{"n":"k","pt":$n[0].Int32,"ps":0},{"n":"spread","pt":$n[0].Single,"ps":1}],"sn":"SquadPos","rt":$n[1].Vector3,"p":[$n[0].Int32,$n[0].Single]},{"a":1,"n":"StartBoss","t":8,"sn":"StartBoss","rt":$n[0].Void},{"a":1,"n":"StartFinisher","t":8,"sn":"StartFinisher","rt":$n[0].Void},{"a":1,"n":"StartMerge","t":8,"pi":[{"n":"mega","pt":$n[0].Boolean,"ps":0}],"sn":"StartMerge","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"StartRun","t":8,"sn":"StartRun","rt":$n[0].Void},{"a":1,"n":"Steer","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"Steer","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"StopAtWall","t":8,"pi":[{"n":"w","pt":$n[4].CrowdTitanGame.BonusWall,"ps":0}],"sn":"StopAtWall","rt":$n[0].Void,"p":[$n[4].CrowdTitanGame.BonusWall]},{"a":1,"n":"SyncUnits","t":8,"pi":[{"n":"instant","pt":$n[0].Boolean,"ps":0}],"sn":"SyncUnits","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Text3D","is":true,"t":8,"pi":[{"n":"parent","pt":$n[1].Transform,"ps":0},{"n":"s","pt":$n[0].String,"ps":1},{"n":"lp","pt":$n[1].Vector3,"ps":2},{"n":"size","pt":$n[0].Single,"ps":3}],"sn":"Text3D","rt":$n[2].TextMeshPro,"p":[$n[1].Transform,$n[0].String,$n[1].Vector3,$n[0].Single]},{"a":1,"n":"TunePostFx","t":8,"sn":"TunePostFx","rt":$n[0].Void},{"a":1,"n":"UnitTarget","t":8,"pi":[{"n":"u","pt":$n[4].CrowdTitanGame.Unit,"ps":0},{"n":"cz","pt":$n[0].Single,"ps":1}],"sn":"UnitTarget","rt":$n[1].Vector3,"p":[$n[4].CrowdTitanGame.Unit,$n[0].Single]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateBoss","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateBoss","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateCamera","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"snap","pt":$n[0].Boolean,"ps":1}],"sn":"UpdateCamera","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Boolean]},{"a":1,"n":"UpdateChargers","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateChargers","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateClash","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateClash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateCounter","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0}],"sn":"UpdateCounter","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateDebris","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateDebris","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateDying","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateDying","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateFlyers","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateFlyers","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateGateGrowth","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0}],"sn":"UpdateGateGrowth","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateIntro","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0}],"sn":"UpdateIntro","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateLost","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0}],"sn":"UpdateLost","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateMerge","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"UpdateMerge","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"UpdateRun","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateRun","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateUI","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0}],"sn":"UpdateUI","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateWon","t":8,"pi":[{"n":"rdt","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"UpdateWon","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"Auto","t":16,"rt":$n[0].Boolean,"g":{"a":1,"n":"get_Auto","t":8,"rt":$n[0].Boolean,"fg":"Auto","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Auto"},{"a":1,"n":"BaseTitanScale","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_BaseTitanScale","t":8,"rt":$n[0].Single,"fg":"BaseTitanScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"BaseTitanScale"},{"a":1,"n":"BossCenterH","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_BossCenterH","t":8,"rt":$n[0].Single,"fg":"BossCenterH","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"BossCenterH"},{"a":1,"n":"Frames","t":16,"rt":$n[0].Int32,"g":{"a":1,"n":"get_Frames","t":8,"rt":$n[0].Int32,"fg":"Frames","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Frames"},{"a":1,"n":"Power","t":16,"rt":$n[0].Int32,"g":{"a":1,"n":"get_Power","t":8,"rt":$n[0].Int32,"fg":"Power","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Power"},{"a":1,"n":"SquadDepth","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_SquadDepth","t":8,"rt":$n[0].Single,"fg":"SquadDepth","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"SquadDepth"},{"a":1,"n":"SquadK","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_SquadK","t":8,"rt":$n[0].Single,"fg":"SquadK","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"SquadK"},{"a":1,"n":"SquadLat","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_SquadLat","t":8,"rt":$n[0].Single,"fg":"SquadLat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"SquadLat"},{"a":1,"n":"SquadRows","t":16,"rt":$n[0].Int32,"g":{"a":1,"n":"get_SquadRows","t":8,"rt":$n[0].Int32,"fg":"SquadRows","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"SquadRows"},{"a":1,"n":"TitanHeight","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_TitanHeight","t":8,"rt":$n[0].Single,"fg":"TitanHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"TitanHeight"},{"a":1,"n":"TitanScale","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_TitanScale","t":8,"rt":$n[0].Single,"fg":"TitanScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"TitanScale"},{"a":1,"n":"UnitScale","t":16,"rt":$n[0].Single,"g":{"a":1,"n":"get_UnitScale","t":8,"rt":$n[0].Single,"fg":"UnitScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"UnitScale"},{"a":1,"n":"BK","is":true,"t":4,"rt":$n[0].Single,"sn":"BK","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Blue","is":true,"t":4,"rt":$n[1].Color,"sn":"Blue","ro":true},{"a":1,"n":"BossFightTime","is":true,"t":4,"rt":$n[0].Single,"sn":"BossFightTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"BossHeight","is":true,"t":4,"rt":$n[0].Single,"sn":"BossHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ChargeTime","is":true,"t":4,"rt":$n[0].Single,"sn":"ChargeTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Dust","is":true,"t":4,"rt":$n[1].Color,"sn":"Dust","ro":true},{"a":1,"n":"H0","t":4,"rt":$n[0].Int32,"sn":"H0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Hole","is":true,"t":4,"rt":$n[0].Single,"sn":"Hole","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"KickImpact","is":true,"t":4,"rt":$n[0].Single,"sn":"KickImpact","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"MaxTitans","is":true,"t":4,"rt":$n[0].Int32,"sn":"MaxTitans","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"MaxUnits","is":true,"t":4,"rt":$n[0].Int32,"sn":"MaxUnits","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"P0","t":4,"rt":$n[0].Int32,"sn":"P0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Punches","is":true,"t":4,"rt":$n[0].Array.type(System.String),"sn":"Punches","ro":true},{"a":1,"n":"Purple","is":true,"t":4,"rt":$n[1].Color,"sn":"Purple","ro":true},{"a":1,"n":"Red","is":true,"t":4,"rt":$n[1].Color,"sn":"Red","ro":true},{"a":1,"n":"RoadHalf","is":true,"t":4,"rt":$n[0].Single,"sn":"RoadHalf","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Spacing","is":true,"t":4,"rt":$n[0].Single,"sn":"Spacing","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Speed","is":true,"t":4,"rt":$n[0].Single,"sn":"Speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"SquadSlots","is":true,"t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"SquadSlots","ro":true},{"a":1,"n":"StartCount","is":true,"t":4,"rt":$n[0].Int32,"sn":"StartCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"TitanHitEvery","is":true,"t":4,"rt":$n[0].Single,"sn":"TitanHitEvery","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"UnitFat","is":true,"t":4,"rt":$n[0].Single,"sn":"UnitFat","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"UnitHeight","is":true,"t":4,"rt":$n[0].Single,"sn":"UnitHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"UnitR","is":true,"t":4,"rt":$n[0].Single,"sn":"UnitR","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"adSent","t":4,"rt":$n[0].Boolean,"sn":"adSent","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"all","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"sn":"all","ro":true},{"a":1,"n":"bluePool","t":4,"rt":$n[4].MeshPool,"sn":"bluePool"},{"a":1,"n":"blueSlots","t":4,"rt":$n[0].Int32,"sn":"blueSlots","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"bonus","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.BonusWall),"sn":"bonus","ro":true},{"a":1,"n":"boss","t":4,"rt":$n[4].CrowdTitanGame.Boss,"sn":"boss"},{"a":1,"n":"bossAnim","t":4,"rt":$n[1].Animator,"sn":"bossAnim"},{"a":1,"n":"bossFlash","t":4,"rt":$n[0].Single,"sn":"bossFlash","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossFlying","t":4,"rt":$n[0].Boolean,"sn":"bossFlying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"bossFrozen","t":4,"rt":$n[0].Boolean,"sn":"bossFrozen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"bossLift","t":4,"rt":$n[0].Single,"sn":"bossLift","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossPitch","t":4,"rt":$n[0].Single,"sn":"bossPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossR","t":4,"rt":System.Array.type(UnityEngine.Renderer),"sn":"bossR"},{"a":1,"n":"bossSpin","t":4,"rt":$n[0].Single,"sn":"bossSpin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossStopped","t":4,"rt":$n[0].Boolean,"sn":"bossStopped","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"bossV","t":4,"rt":$n[0].Single,"sn":"bossV","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossVy","t":4,"rt":$n[0].Single,"sn":"bossVy","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossY","t":4,"rt":$n[0].Single,"sn":"bossY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"a":1,"n":"camPos","t":4,"rt":$n[1].Vector3,"sn":"camPos"},{"a":1,"n":"camRot","t":4,"rt":$n[1].Quaternion,"sn":"camRot"},{"at":[new UnityEngine.TooltipAttribute("The character set (playable: linked here so the web build includes it).")],"a":2,"n":"characters","t":4,"rt":$n[4].CharacterSet,"sn":"characters"},{"a":1,"n":"chargers","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Charger),"sn":"chargers","ro":true},{"a":1,"n":"cheerT","t":4,"rt":$n[0].Single,"sn":"cheerT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"clashAcc","t":4,"rt":$n[0].Single,"sn":"clashAcc","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"clashPops","t":4,"rt":$n[0].Int32,"sn":"clashPops","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"clashT","t":4,"rt":$n[0].Single,"sn":"clashT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"count","t":4,"rt":$n[0].Int32,"sn":"count","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"crowdZoom","t":4,"rt":$n[0].Single,"sn":"crowdZoom","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"debris","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Debris),"sn":"debris","ro":true},{"a":1,"n":"displayCount","t":4,"rt":$n[0].Single,"sn":"displayCount","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"displayPower","t":4,"rt":$n[0].Single,"sn":"displayPower","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dist","t":4,"rt":$n[0].Single,"sn":"dist","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragStartTx","t":4,"rt":$n[0].Single,"sn":"dragStartTx","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragStartX","t":4,"rt":$n[0].Single,"sn":"dragStartX","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"dragging","t":4,"rt":$n[0].Boolean,"sn":"dragging","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"dying","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Dying),"sn":"dying","ro":true},{"a":1,"n":"endCardT","t":4,"rt":$n[0].Single,"sn":"endCardT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"endShown","t":4,"rt":$n[0].Boolean,"sn":"endShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"endT","t":4,"rt":$n[0].Single,"sn":"endT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"finalDone","t":4,"rt":$n[0].Boolean,"sn":"finalDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"finalT","t":4,"rt":$n[0].Single,"sn":"finalT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flyers","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Flyer),"sn":"flyers","ro":true},{"a":1,"n":"fovKick","t":4,"rt":$n[0].Single,"sn":"fovKick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ft","t":4,"rt":$n[0].Single,"sn":"ft","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"fx","t":4,"rt":$n[4].Fx,"sn":"fx"},{"a":1,"n":"gates","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Gate),"sn":"gates","ro":true},{"a":1,"n":"hitStop","t":4,"rt":$n[0].Single,"sn":"hitStop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"introSmashed","t":4,"rt":$n[0].Boolean,"sn":"introSmashed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"introT","t":4,"rt":$n[0].Single,"sn":"introT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kickDrop","t":4,"rt":$n[0].Single,"sn":"kickDrop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kickLeft","t":4,"rt":$n[0].Single,"sn":"kickLeft","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"kickShift","t":4,"rt":$n[0].Single,"sn":"kickShift","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"killDone","t":4,"rt":$n[0].Boolean,"sn":"killDone","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"landT","t":4,"rt":$n[0].Single,"sn":"landT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastCaption","t":4,"rt":$n[0].String,"sn":"lastCaption"},{"a":1,"n":"lastMult","t":4,"rt":$n[0].Single,"sn":"lastMult","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"loseReason","t":4,"rt":$n[0].String,"sn":"loseReason"},{"a":1,"n":"megaMat","t":4,"rt":$n[1].Material,"sn":"megaMat"},{"a":1,"n":"megaMerge","t":4,"rt":$n[0].Boolean,"sn":"megaMerge","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"megaScale","t":4,"rt":$n[0].Single,"sn":"megaScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mob","t":4,"rt":$n[4].CrowdTitanGame.Mob,"sn":"mob"},{"a":1,"n":"mobPrevZ","t":4,"rt":$n[0].Single,"sn":"mobPrevZ","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"mode","t":4,"rt":$n[4].GameMode,"sn":"mode","box":function ($v) { return Bridge.box($v, CrowdTitan.GameMode, System.Enum.toStringFn(CrowdTitan.GameMode));}},{"a":1,"n":"mpb","t":4,"rt":$n[1].MaterialPropertyBlock,"sn":"mpb"},{"a":1,"n":"mt","t":4,"rt":$n[0].Single,"sn":"mt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"nextBonus","t":4,"rt":$n[0].Int32,"sn":"nextBonus","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"nextHit","t":4,"rt":$n[0].Single,"sn":"nextHit","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"nextId","t":4,"rt":$n[0].Int32,"sn":"nextId","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"phase","t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"phase","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":1,"n":"progLen","t":4,"rt":$n[0].Single,"sn":"progLen","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"punchIdx","t":4,"rt":$n[0].Int32,"sn":"punchIdx","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"redPool","t":4,"rt":$n[4].MeshPool,"sn":"redPool"},{"a":1,"n":"redSlots","t":4,"rt":$n[0].Int32,"sn":"redSlots","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"reds","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"sn":"reds","ro":true},{"a":1,"n":"rel","t":4,"rt":$n[3].List$1(UnityEngine.Vector2),"sn":"rel","ro":true},{"a":1,"n":"set","t":4,"rt":$n[4].CharacterSet,"sn":"set"},{"a":1,"n":"sfx","t":4,"rt":$n[4].Sfx,"sn":"sfx"},{"a":1,"n":"shake","t":4,"rt":$n[0].Single,"sn":"shake","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shock","t":4,"rt":$n[1].Transform,"sn":"shock"},{"a":1,"n":"shockT","t":4,"rt":$n[0].Single,"sn":"shockT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"squad","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Rig),"sn":"squad","ro":true},{"a":1,"n":"stepT","t":4,"rt":$n[0].Single,"sn":"stepT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"taken","t":4,"rt":$n[3].List$1(System.Boolean),"sn":"taken","ro":true},{"a":1,"n":"tier","t":4,"rt":$n[0].Int32,"sn":"tier","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"titan","t":4,"rt":$n[0].Boolean,"sn":"titan","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"titanAnim","t":4,"rt":$n[1].Animator,"sn":"titanAnim"},{"a":1,"n":"titanCount","t":4,"rt":$n[0].Int32,"sn":"titanCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"titanDead","t":4,"rt":$n[0].Boolean,"sn":"titanDead","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"titanEmission","t":4,"rt":$n[1].Color,"sn":"titanEmission"},{"a":1,"n":"titanFlash","t":4,"rt":$n[0].Single,"sn":"titanFlash","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"titanLight","t":4,"rt":$n[1].Light,"sn":"titanLight"},{"a":1,"n":"titanPop","t":4,"rt":$n[0].Single,"sn":"titanPop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"titanR","t":4,"rt":System.Array.type(UnityEngine.Renderer),"sn":"titanR"},{"a":1,"n":"titanScaleLock","t":4,"rt":$n[0].Single,"sn":"titanScaleLock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"titanTr","t":4,"rt":$n[1].Transform,"sn":"titanTr"},{"a":1,"n":"ts","t":4,"rt":$n[0].Single,"sn":"ts","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tsTarget","t":4,"rt":$n[0].Single,"sn":"tsTarget","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"tx","t":4,"rt":$n[0].Single,"sn":"tx","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"ui","t":4,"rt":$n[4].GameUI,"sn":"ui"},{"a":1,"n":"unitPower","t":4,"rt":$n[0].Int32,"sn":"unitPower","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"units","t":4,"rt":$n[3].List$1(CrowdTitan.CrowdTitanGame.Unit),"sn":"units","ro":true},{"a":1,"n":"wall","t":4,"rt":$n[4].CrowdTitanGame.Wall,"sn":"wall"},{"a":1,"n":"x","t":4,"rt":$n[0].Single,"sn":"x","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame end.*/

    /*CrowdTitan.CrowdTitanGame+Phase start.*/
    $m("CrowdTitan.CrowdTitanGame.Phase", function () { return {"td":$n[4].CrowdTitanGame,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Boss","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Boss","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Clash","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Clash","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Intro","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Intro","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Lost","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Lost","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Merge","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Merge","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Run","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Run","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"WaitStart","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"WaitStart","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}},{"a":2,"n":"Won","is":true,"t":4,"rt":$n[4].CrowdTitanGame.Phase,"sn":"Won","box":function ($v) { return Bridge.box($v, CrowdTitan.CrowdTitanGame.Phase, System.Enum.toStringFn(CrowdTitan.CrowdTitanGame.Phase));}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Phase end.*/

    /*CrowdTitan.CrowdTitanGame+Opt start.*/
    $m("CrowdTitan.CrowdTitanGame.Opt", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[0].Char,$n[0].Int32,$n[0].Boolean],"pi":[{"n":"t","pt":$n[0].Char,"ps":0},{"n":"v","dv":0,"o":true,"pt":$n[0].Int32,"ps":1},{"n":"titans","dv":false,"o":true,"pt":$n[0].Boolean,"ps":2}],"sn":"ctor"},{"a":2,"n":"Col","t":16,"rt":$n[1].Color,"g":{"a":2,"n":"get_Col","t":8,"rt":$n[1].Color,"fg":"Col"},"fn":"Col"},{"a":2,"n":"CrowdLabel","t":16,"rt":$n[0].String,"g":{"a":2,"n":"get_CrowdLabel","t":8,"rt":$n[0].String,"fg":"CrowdLabel"},"fn":"CrowdLabel"},{"a":2,"n":"Label","t":16,"rt":$n[0].String,"g":{"a":2,"n":"get_Label","t":8,"rt":$n[0].String,"fg":"Label"},"fn":"Label"},{"a":2,"n":"Short","t":16,"rt":$n[0].String,"g":{"a":2,"n":"get_Short","t":8,"rt":$n[0].String,"fg":"Short"},"fn":"Short"},{"a":2,"n":"t","t":4,"rt":$n[0].Char,"sn":"t","ro":true,"box":function ($v) { return Bridge.box($v, System.Char, String.fromCharCode, System.Char.getHashCode);}},{"a":2,"n":"titans","t":4,"rt":$n[0].Boolean,"sn":"titans","ro":true,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"v","t":4,"rt":$n[0].Int32,"sn":"v","ro":true,"box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Opt end.*/

    /*CrowdTitan.CrowdTitanGame+Gate start.*/
    $m("CrowdTitan.CrowdTitanGame.Gate", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"L","t":4,"rt":$n[4].CrowdTitanGame.Opt,"sn":"L"},{"a":2,"n":"R","t":4,"rt":$n[4].CrowdTitanGame.Opt,"sn":"R"},{"a":2,"n":"bar","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"bar","ro":true},{"a":2,"n":"capL","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"capL","ro":true},{"a":2,"n":"capR","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"capR","ro":true},{"a":2,"n":"cur","t":4,"rt":$n[0].Single,"sn":"cur","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"done","t":4,"rt":$n[0].Boolean,"sn":"done","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"fail","t":4,"rt":$n[0].Char,"sn":"fail","box":function ($v) { return Bridge.box($v, System.Char, String.fromCharCode, System.Char.getHashCode);}},{"a":2,"n":"glass","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"glass","ro":true},{"a":2,"n":"glued","t":4,"rt":System.Array.type(CrowdTitan.Merger.Result),"sn":"glued","ro":true},{"a":2,"n":"growT","t":4,"rt":$n[0].Single,"sn":"growT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"grown","t":4,"rt":$n[0].Boolean,"sn":"grown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"h","t":4,"rt":$n[0].Single,"sn":"h","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"labels","t":4,"rt":System.Array.type(TMPro.TextMeshPro),"sn":"labels","ro":true},{"a":2,"n":"liquid","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"liquid","ro":true},{"a":2,"n":"panels","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"panels","ro":true},{"a":2,"n":"parts","t":4,"rt":System.Array.type(System.Collections.Generic.List$1(UnityEngine.GameObject)),"sn":"parts","ro":true},{"a":2,"n":"postL","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"postL","ro":true},{"a":2,"n":"postR","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"postR","ro":true},{"a":2,"n":"rings","t":4,"rt":System.Array.type(UnityEngine.Transform, 2),"sn":"rings","ro":true},{"a":2,"n":"root","t":4,"rt":$n[1].Transform,"sn":"root"},{"a":2,"n":"win","t":4,"rt":$n[0].Char,"sn":"win","box":function ($v) { return Bridge.box($v, System.Char, String.fromCharCode, System.Char.getHashCode);}},{"a":2,"n":"z","t":4,"rt":$n[0].Single,"sn":"z","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Gate end.*/

    /*CrowdTitan.CrowdTitanGame+Mob start.*/
    $m("CrowdTitan.CrowdTitanGame.Mob", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"done","t":4,"rt":$n[0].Boolean,"sn":"done","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"n","t":4,"rt":$n[0].Int32,"sn":"n","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"n0","t":4,"rt":$n[0].Int32,"sn":"n0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"z","t":4,"rt":$n[0].Single,"sn":"z","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Mob end.*/

    /*CrowdTitan.CrowdTitanGame+BonusWall start.*/
    $m("CrowdTitan.CrowdTitanGame.BonusWall", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"bricks","t":4,"rt":$n[3].List$1(UnityEngine.GameObject),"sn":"bricks","ro":true},{"a":2,"n":"broken","t":4,"rt":$n[0].Boolean,"sn":"broken","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"col","t":4,"rt":$n[1].Color,"sn":"col"},{"a":2,"n":"hp","t":4,"rt":$n[0].Int32,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"label","t":4,"rt":$n[2].TextMeshPro,"sn":"label"},{"a":2,"n":"mult","t":4,"rt":$n[0].Single,"sn":"mult","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"root","t":4,"rt":$n[1].Transform,"sn":"root"},{"a":2,"n":"whole","t":4,"rt":$n[4].Merger.Result,"sn":"whole"},{"a":2,"n":"z","t":4,"rt":$n[0].Single,"sn":"z","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+BonusWall end.*/

    /*CrowdTitan.CrowdTitanGame+Wall start.*/
    $m("CrowdTitan.CrowdTitanGame.Wall", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"bricks","t":4,"rt":$n[3].List$1(UnityEngine.GameObject),"sn":"bricks","ro":true},{"a":2,"n":"broken","t":4,"rt":$n[0].Boolean,"sn":"broken","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"done","t":4,"rt":$n[0].Boolean,"sn":"done","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"root","t":4,"rt":$n[1].Transform,"sn":"root"},{"a":2,"n":"whole","t":4,"rt":$n[4].Merger.Result,"sn":"whole"},{"a":2,"n":"z","t":4,"rt":$n[0].Single,"sn":"z","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Wall end.*/

    /*CrowdTitan.CrowdTitanGame+Boss start.*/
    $m("CrowdTitan.CrowdTitanGame.Boss", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"flinch","t":4,"rt":$n[0].Single,"sn":"flinch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"hp","t":4,"rt":$n[0].Int32,"sn":"hp","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"hp0","t":4,"rt":$n[0].Int32,"sn":"hp0","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"taunted","t":4,"rt":$n[0].Boolean,"sn":"taunted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"tr","t":4,"rt":$n[1].Transform,"sn":"tr"},{"a":2,"n":"z","t":4,"rt":$n[0].Single,"sn":"z","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Boss end.*/

    /*CrowdTitan.CrowdTitanGame+Unit start.*/
    $m("CrowdTitan.CrowdTitanGame.Unit", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"born","t":4,"rt":$n[0].Single,"sn":"born","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"i","t":4,"rt":$n[0].Int32,"sn":"i","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"mergeOff","t":4,"rt":$n[1].Vector2,"sn":"mergeOff"},{"a":2,"n":"passed","t":4,"rt":$n[0].Boolean,"sn":"passed","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector3,"sn":"pos"},{"a":2,"n":"slot","t":4,"rt":$n[0].Int32,"sn":"slot","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"vel","t":4,"rt":$n[1].Vector2,"sn":"vel"}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Unit end.*/

    /*CrowdTitan.CrowdTitanGame+Charger start.*/
    $m("CrowdTitan.CrowdTitanGame.Charger", function () { return {"td":$n[4].CrowdTitanGame,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"frame","t":4,"rt":$n[0].Int32,"sn":"frame","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"from","t":4,"rt":$n[1].Vector3,"sn":"from"},{"a":2,"n":"red","t":4,"rt":$n[0].Boolean,"sn":"red","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"to","t":4,"rt":$n[1].Vector3,"sn":"to"}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Charger end.*/

    /*CrowdTitan.CrowdTitanGame+Dying start.*/
    $m("CrowdTitan.CrowdTitanGame.Dying", function () { return {"td":$n[4].CrowdTitanGame,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"frame","t":4,"rt":$n[0].Int32,"sn":"frame","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector3,"sn":"pos"},{"a":2,"n":"red","t":4,"rt":$n[0].Boolean,"sn":"red","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Dying end.*/

    /*CrowdTitan.CrowdTitanGame+Flyer start.*/
    $m("CrowdTitan.CrowdTitanGame.Flyer", function () { return {"td":$n[4].CrowdTitanGame,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"frame","t":4,"rt":$n[0].Int32,"sn":"frame","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector3,"sn":"pos"},{"a":2,"n":"red","t":4,"rt":$n[0].Boolean,"sn":"red","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"rot","t":4,"rt":$n[1].Quaternion,"sn":"rot"},{"a":2,"n":"spin","t":4,"rt":$n[1].Vector3,"sn":"spin"},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[1].Vector3,"sn":"vel"}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Flyer end.*/

    /*CrowdTitan.CrowdTitanGame+Rig start.*/
    $m("CrowdTitan.CrowdTitanGame.Rig", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"anim","t":4,"rt":$n[1].Animator,"sn":"anim"},{"a":2,"n":"mergeOff","t":4,"rt":$n[1].Vector2,"sn":"mergeOff"},{"a":2,"n":"pop","t":4,"rt":$n[0].Single,"sn":"pop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"r","t":4,"rt":System.Array.type(UnityEngine.Renderer),"sn":"r"},{"a":2,"n":"tr","t":4,"rt":$n[1].Transform,"sn":"tr"}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Rig end.*/

    /*CrowdTitan.CrowdTitanGame+Debris start.*/
    $m("CrowdTitan.CrowdTitanGame.Debris", function () { return {"td":$n[4].CrowdTitanGame,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[1].Vector3,"sn":"spin"},{"a":2,"n":"tr","t":4,"rt":$n[1].Transform,"sn":"tr"},{"a":2,"n":"vel","t":4,"rt":$n[1].Vector3,"sn":"vel"}]}; }, $n);
    /*CrowdTitan.CrowdTitanGame+Debris end.*/

    /*CrowdTitan.Fx start.*/
    $m("CrowdTitan.Fx", function () { return {"nested":[$n[4].Fx.P],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Burst","t":8,"pi":[{"n":"at","pt":$n[1].Vector3,"ps":0},{"n":"c","pt":$n[1].Color,"ps":1},{"n":"n","pt":$n[0].Int32,"ps":2},{"n":"speed","pt":$n[0].Single,"ps":3},{"n":"size","pt":$n[0].Single,"ps":4},{"n":"up","dv":1.2,"o":true,"pt":$n[0].Single,"ps":5}],"sn":"Burst","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Color,$n[0].Int32,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"ColIdx","t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0}],"sn":"ColIdx","rt":$n[0].Int32,"p":[$n[1].Color],"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Confetti","t":8,"pi":[{"n":"center","pt":$n[1].Vector3,"ps":0},{"n":"w","pt":$n[0].Single,"ps":1},{"n":"d","pt":$n[0].Single,"ps":2},{"n":"n","pt":$n[0].Int32,"ps":3}],"sn":"Confetti","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Single,$n[0].Single,$n[0].Int32]},{"a":1,"n":"Corner","is":true,"t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0}],"sn":"Corner","rt":$n[1].Vector3,"p":[$n[0].Int32]},{"a":1,"n":"CubeData","is":true,"t":8,"sn":"CubeData","rt":$n[0].Void},{"a":2,"n":"Draw","t":8,"sn":"Draw","rt":$n[0].Void},{"a":2,"n":"Ring","t":8,"pi":[{"n":"center","pt":$n[1].Vector3,"ps":0},{"n":"c","pt":$n[1].Color,"ps":1},{"n":"n","pt":$n[0].Int32,"ps":2},{"n":"speed","pt":$n[0].Single,"ps":3},{"n":"size","pt":$n[0].Single,"ps":4}],"sn":"Ring","rt":$n[0].Void,"p":[$n[1].Vector3,$n[1].Color,$n[0].Int32,$n[0].Single,$n[0].Single]},{"a":2,"n":"Shards","t":8,"pi":[{"n":"center","pt":$n[1].Vector3,"ps":0},{"n":"w","pt":$n[0].Single,"ps":1},{"n":"h","pt":$n[0].Single,"ps":2},{"n":"c","pt":$n[1].Color,"ps":3},{"n":"n","pt":$n[0].Int32,"ps":4}],"sn":"Shards","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Single,$n[0].Single,$n[1].Color,$n[0].Int32]},{"a":2,"n":"Update","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Update","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Max","is":true,"t":4,"rt":$n[0].Int32,"sn":"Max","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"cols","t":4,"rt":$n[3].List$1(UnityEngine.Color),"sn":"cols","ro":true},{"a":1,"n":"cubeT","is":true,"t":4,"rt":$n[0].Array.type(System.Int32),"sn":"cubeT"},{"a":1,"n":"mats","t":4,"rt":$n[3].List$1(UnityEngine.Material),"sn":"mats","ro":true},{"a":1,"n":"meshes","t":4,"rt":$n[3].List$1(UnityEngine.Mesh),"sn":"meshes","ro":true},{"a":1,"n":"ns","t":4,"rt":$n[3].List$1(System.Collections.Generic.List$1(UnityEngine.Vector3)),"sn":"ns","ro":true},{"a":1,"n":"ps","t":4,"rt":$n[3].List$1(CrowdTitan.Fx.P),"sn":"ps","ro":true},{"a":1,"n":"tris","t":4,"rt":$n[3].List$1(System.Collections.Generic.List$1(System.Int32)),"sn":"tris","ro":true},{"a":1,"n":"vs","t":4,"rt":$n[3].List$1(System.Collections.Generic.List$1(UnityEngine.Vector3)),"sn":"vs","ro":true}]}; }, $n);
    /*CrowdTitan.Fx end.*/

    /*CrowdTitan.Fx+P start.*/
    $m("CrowdTitan.Fx.P", function () { return {"td":$n[4].Fx,"att":1048843,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ang","t":4,"rt":$n[0].Single,"sn":"ang","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"angVel","t":4,"rt":$n[0].Single,"sn":"angVel","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"axis","t":4,"rt":$n[1].Vector3,"sn":"axis"},{"a":2,"n":"col","t":4,"rt":$n[0].Int32,"sn":"col","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"confetti","t":4,"rt":$n[0].Boolean,"sn":"confetti","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"max","t":4,"rt":$n[0].Single,"sn":"max","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector3,"sn":"pos"},{"a":2,"n":"rot","t":4,"rt":$n[1].Quaternion,"sn":"rot"},{"a":2,"n":"shard","t":4,"rt":$n[0].Boolean,"sn":"shard","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"size","t":4,"rt":$n[0].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[1].Vector3,"sn":"vel"}]}; }, $n);
    /*CrowdTitan.Fx+P end.*/

    /*CrowdTitan.GameMode start.*/
    $m("CrowdTitan.GameMode", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AdFail","is":true,"t":4,"rt":$n[4].GameMode,"sn":"AdFail","box":function ($v) { return Bridge.box($v, CrowdTitan.GameMode, System.Enum.toStringFn(CrowdTitan.GameMode));}},{"a":2,"n":"AdWin","is":true,"t":4,"rt":$n[4].GameMode,"sn":"AdWin","box":function ($v) { return Bridge.box($v, CrowdTitan.GameMode, System.Enum.toStringFn(CrowdTitan.GameMode));}},{"a":2,"n":"Play","is":true,"t":4,"rt":$n[4].GameMode,"sn":"Play","box":function ($v) { return Bridge.box($v, CrowdTitan.GameMode, System.Enum.toStringFn(CrowdTitan.GameMode));}}]}; }, $n);
    /*CrowdTitan.GameMode end.*/

    /*CrowdTitan.GameConfig start.*/
    $m("CrowdTitan.GameConfig", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"AdFinished","is":true,"t":4,"rt":Function,"sn":"AdFinished"},{"a":2,"n":"ModeKey","is":true,"t":4,"rt":$n[0].String,"sn":"ModeKey"}]}; }, $n);
    /*CrowdTitan.GameConfig end.*/

    /*CrowdTitan.GameUI start.*/
    $m("CrowdTitan.GameUI", function () { return {"nested":[$n[4].GameUI.Pill,$n[4].GameUI.Floater,$n[4].GameUI.Mark,$n[4].GameUI.MarkDot],"att":1048577,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[1].Camera],"pi":[{"n":"cam","pt":$n[1].Camera,"ps":0}],"sn":"ctor"},{"a":2,"n":"BigText","t":8,"pi":[{"n":"s","pt":$n[0].String,"ps":0},{"n":"life","dv":1.6,"o":true,"pt":$n[0].Single,"ps":1},{"n":"y","dv":330.0,"o":true,"pt":$n[0].Single,"ps":2}],"sn":"BigText","rt":$n[0].Void,"p":[$n[0].String,$n[0].Single,$n[0].Single]},{"a":1,"n":"BuildHand","is":true,"t":8,"pi":[{"n":"parent","pt":$n[1].RectTransform,"ps":0}],"sn":"BuildHand","rt":$n[1].RectTransform,"p":[$n[1].RectTransform]},{"a":1,"n":"EaseOutBack","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"EaseOutBack","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Flash","t":8,"pi":[{"n":"a","pt":$n[0].Single,"ps":0}],"sn":"Flash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Float","t":8,"pi":[{"n":"s","pt":$n[0].String,"ps":0},{"n":"world","pt":$n[1].Vector3,"ps":1},{"n":"c","pt":$n[1].Color,"ps":2},{"n":"size","dv":70.0,"o":true,"pt":$n[0].Single,"ps":3},{"n":"life","dv":1.1,"o":true,"pt":$n[0].Single,"ps":4},{"n":"follow","dv":false,"o":true,"pt":$n[0].Boolean,"ps":5}],"sn":"Float","rt":$n[0].Void,"p":[$n[0].String,$n[1].Vector3,$n[1].Color,$n[0].Single,$n[0].Single,$n[0].Boolean]},{"a":2,"n":"HideProgress","t":8,"sn":"HideProgress","rt":$n[0].Void},{"a":1,"n":"Img","is":true,"t":8,"pi":[{"n":"r","pt":$n[1].RectTransform,"ps":0},{"n":"c","pt":$n[1].Color,"ps":1},{"n":"sliced","pt":$n[0].Boolean,"ps":2},{"n":"s","dv":null,"o":true,"pt":$n[1].Sprite,"ps":3}],"sn":"Img","rt":$n[6].Image,"p":[$n[1].RectTransform,$n[1].Color,$n[0].Boolean,$n[1].Sprite]},{"a":1,"n":"Layer","t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0}],"sn":"Layer","rt":$n[1].RectTransform,"p":[$n[0].String]},{"a":1,"n":"MakePill","t":8,"pi":[{"n":"c","pt":$n[1].Color,"ps":0}],"sn":"MakePill","rt":$n[4].GameUI.Pill,"p":[$n[1].Color]},{"a":1,"n":"OnScreen","t":8,"pi":[{"n":"world","pt":$n[1].Vector3,"ps":0},{"n":"sp","out":true,"pt":$n[1].Vector3,"ps":1}],"sn":"OnScreen","rt":$n[0].Boolean,"p":[$n[1].Vector3,$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"RT","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"parent","pt":$n[1].Transform,"ps":1}],"sn":"RT","rt":$n[1].RectTransform,"p":[$n[0].String,$n[1].Transform]},{"a":2,"n":"SetBoss","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0},{"n":"world","pt":$n[1].Vector3,"ps":1},{"n":"hp","pt":$n[0].Int32,"ps":2},{"n":"hp0","pt":$n[0].Int32,"ps":3}],"sn":"SetBoss","rt":$n[0].Void,"p":[$n[0].Boolean,$n[1].Vector3,$n[0].Int32,$n[0].Int32]},{"a":2,"n":"SetCaption","t":8,"pi":[{"n":"s","pt":$n[0].String,"ps":0}],"sn":"SetCaption","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"SetHand","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0},{"n":"world","pt":$n[1].Vector3,"ps":1}],"sn":"SetHand","rt":$n[0].Void,"p":[$n[0].Boolean,$n[1].Vector3]},{"a":2,"n":"SetHint","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetHint","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"SetMilestones","t":8,"pi":[{"n":"list","pt":$n[3].List$1(CrowdTitan.GameUI.Mark),"ps":0}],"sn":"SetMilestones","rt":$n[0].Void,"p":[$n[3].List$1(CrowdTitan.GameUI.Mark)]},{"a":2,"n":"SetPill","t":8,"pi":[{"n":"p","pt":$n[4].GameUI.Pill,"ps":0},{"n":"on","pt":$n[0].Boolean,"ps":1},{"n":"world","pt":$n[1].Vector3,"ps":2},{"n":"s","pt":$n[0].String,"ps":3},{"n":"upPx","dv":0.0,"o":true,"pt":$n[0].Single,"ps":4},{"n":"value","dv":-2147483648,"o":true,"pt":$n[0].Int32,"ps":5}],"sn":"SetPill","rt":$n[0].Void,"p":[$n[4].GameUI.Pill,$n[0].Boolean,$n[1].Vector3,$n[0].String,$n[0].Single,$n[0].Int32]},{"a":2,"n":"SetProgress","t":8,"pi":[{"n":"p","pt":$n[0].Single,"ps":0}],"sn":"SetProgress","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"SetTop","is":true,"t":8,"pi":[{"n":"r","pt":$n[1].RectTransform,"ps":0},{"n":"x","pt":$n[0].Single,"ps":1},{"n":"y","pt":$n[0].Single,"ps":2},{"n":"w","pt":$n[0].Single,"ps":3},{"n":"h","pt":$n[0].Single,"ps":4}],"sn":"SetTop","rt":$n[0].Void,"p":[$n[1].RectTransform,$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":2,"n":"ShowEnd","t":8,"pi":[{"n":"win","pt":$n[0].Boolean,"ps":0},{"n":"ad","pt":$n[0].Boolean,"ps":1},{"n":"sub","pt":$n[0].String,"ps":2},{"n":"starCount","pt":$n[0].Int32,"ps":3},{"n":"coins","pt":$n[0].Int32,"ps":4}],"sn":"ShowEnd","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[0].String,$n[0].Int32,$n[0].Int32]},{"a":1,"n":"Stretch","is":true,"t":8,"pi":[{"n":"r","pt":$n[1].RectTransform,"ps":0}],"sn":"Stretch","rt":$n[0].Void,"p":[$n[1].RectTransform]},{"a":1,"n":"Txt","is":true,"t":8,"pi":[{"n":"parent","pt":$n[1].Transform,"ps":0},{"n":"s","pt":$n[0].String,"ps":1},{"n":"size","pt":$n[0].Single,"ps":2},{"n":"c","pt":$n[1].Color,"ps":3},{"n":"outline","pt":$n[0].Single,"ps":4}],"sn":"Txt","rt":$n[2].TextMeshProUGUI,"p":[$n[1].Transform,$n[0].String,$n[0].Single,$n[1].Color,$n[0].Single]},{"a":2,"n":"Update","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Update","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"UpdateBig","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"UpdateBig","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"BarH","is":true,"t":4,"rt":$n[0].Single,"sn":"BarH","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"BarW","is":true,"t":4,"rt":$n[0].Single,"sn":"BarW","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Gold","is":true,"t":4,"rt":$n[1].Color,"sn":"Gold","ro":true},{"a":2,"n":"Green","is":true,"t":4,"rt":$n[1].Color,"sn":"Green","ro":true},{"a":2,"n":"OnButton","t":4,"rt":Function,"sn":"OnButton"},{"a":2,"n":"OnCoinTick","t":4,"rt":Function,"sn":"OnCoinTick"},{"a":2,"n":"OnStar","t":4,"rt":Function,"sn":"OnStar"},{"a":2,"n":"PlayerAnchor","t":4,"rt":Function,"sn":"PlayerAnchor"},{"a":2,"n":"RedText","is":true,"t":4,"rt":$n[1].Color,"sn":"RedText","ro":true},{"a":1,"n":"big","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"big"},{"a":1,"n":"bigLife","t":4,"rt":$n[0].Single,"sn":"bigLife","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bigT","t":4,"rt":$n[0].Single,"sn":"bigT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"bossBar","t":4,"rt":$n[1].RectTransform,"sn":"bossBar","ro":true},{"a":1,"n":"bossFill","t":4,"rt":$n[1].RectTransform,"sn":"bossFill","ro":true},{"a":1,"n":"bossTxt","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"bossTxt","ro":true},{"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam","ro":true},{"a":1,"n":"canvas","t":4,"rt":$n[1].Canvas,"sn":"canvas","ro":true},{"a":1,"n":"caption","t":4,"rt":$n[0].String,"sn":"caption"},{"a":1,"n":"captionPop","t":4,"rt":$n[0].Single,"sn":"captionPop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"captionRT","t":4,"rt":$n[1].RectTransform,"sn":"captionRT","ro":true},{"a":1,"n":"captionTxt","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"captionTxt","ro":true},{"a":1,"n":"coinTxt","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"coinTxt"},{"a":1,"n":"coinsWon","t":4,"rt":$n[0].Int32,"sn":"coinsWon","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"crowdPill","t":4,"rt":$n[4].GameUI.Pill,"sn":"crowdPill","ro":true},{"a":1,"n":"endButton","t":4,"rt":$n[1].RectTransform,"sn":"endButton"},{"a":1,"n":"endCard","t":4,"rt":$n[1].RectTransform,"sn":"endCard"},{"a":1,"n":"endHand","t":4,"rt":$n[1].RectTransform,"sn":"endHand"},{"a":1,"n":"endT","t":4,"rt":$n[0].Single,"sn":"endT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"flash","t":4,"rt":$n[6].Image,"sn":"flash","ro":true},{"a":1,"n":"flashA","t":4,"rt":$n[0].Single,"sn":"flashA","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"floaters","t":4,"rt":$n[3].List$1(CrowdTitan.GameUI.Floater),"sn":"floaters","ro":true},{"a":1,"n":"hand","t":4,"rt":$n[1].RectTransform,"sn":"hand","ro":true},{"a":1,"n":"handRing","t":4,"rt":$n[1].RectTransform,"sn":"handRing","ro":true},{"a":1,"n":"hint","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"hint","ro":true},{"a":1,"n":"hintBox","t":4,"rt":$n[1].RectTransform,"sn":"hintBox","ro":true},{"a":1,"n":"hudLayer","t":4,"rt":$n[1].RectTransform,"sn":"hudLayer","ro":true},{"a":1,"n":"marks","t":4,"rt":$n[3].List$1(CrowdTitan.GameUI.MarkDot),"sn":"marks","ro":true},{"a":2,"n":"mobPill","t":4,"rt":$n[4].GameUI.Pill,"sn":"mobPill","ro":true},{"a":1,"n":"progRoot","t":4,"rt":$n[1].RectTransform,"sn":"progRoot"},{"a":1,"n":"progress","t":4,"rt":$n[0].Single,"sn":"progress","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"progressMarker","t":4,"rt":$n[1].RectTransform,"sn":"progressMarker","ro":true},{"a":1,"n":"progressMask","t":4,"rt":$n[1].RectTransform,"sn":"progressMask","ro":true},{"a":1,"n":"rays","t":4,"rt":$n[1].RectTransform,"sn":"rays"},{"a":1,"n":"ribbon","t":4,"rt":$n[1].RectTransform,"sn":"ribbon"},{"a":1,"n":"root","t":4,"rt":$n[1].RectTransform,"sn":"root","ro":true},{"a":1,"n":"stars","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"stars"},{"a":1,"n":"starsWon","t":4,"rt":$n[0].Int32,"sn":"starsWon","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"titanPill","t":4,"rt":$n[4].GameUI.Pill,"sn":"titanPill","ro":true},{"a":1,"n":"title","t":4,"rt":$n[1].RectTransform,"sn":"title"},{"a":1,"n":"topLayer","t":4,"rt":$n[1].RectTransform,"sn":"topLayer","ro":true},{"a":1,"n":"worldLayer","t":4,"rt":$n[1].RectTransform,"sn":"worldLayer","ro":true}]}; }, $n);
    /*CrowdTitan.GameUI end.*/

    /*CrowdTitan.GameUI+Pill start.*/
    $m("CrowdTitan.GameUI.Pill", function () { return {"td":$n[4].GameUI,"att":1048578,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"baseCol","t":4,"rt":$n[1].Color,"sn":"baseCol"},{"a":2,"n":"bg","t":4,"rt":$n[6].Image,"sn":"bg"},{"a":2,"n":"bump","t":4,"rt":$n[0].Single,"sn":"bump","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"inner","t":4,"rt":$n[6].Image,"sn":"inner"},{"a":2,"n":"last","t":4,"rt":$n[0].String,"sn":"last"},{"a":2,"n":"lastValue","t":4,"rt":$n[0].Int32,"sn":"lastValue","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"pop","t":4,"rt":$n[0].Single,"sn":"pop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rt","t":4,"rt":$n[1].RectTransform,"sn":"rt"},{"a":2,"n":"shakeT","t":4,"rt":$n[0].Single,"sn":"shakeT","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"tint","t":4,"rt":$n[0].Single,"sn":"tint","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"txt","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"txt"}]}; }, $n);
    /*CrowdTitan.GameUI+Pill end.*/

    /*CrowdTitan.GameUI+Floater start.*/
    $m("CrowdTitan.GameUI.Floater", function () { return {"td":$n[4].GameUI,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"follow","t":4,"rt":$n[0].Boolean,"sn":"follow","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"max","t":4,"rt":$n[0].Single,"sn":"max","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"rise","t":4,"rt":$n[0].Single,"sn":"rise","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"size","t":4,"rt":$n[0].Single,"sn":"size","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"t","t":4,"rt":$n[2].TextMeshProUGUI,"sn":"t"},{"a":2,"n":"world","t":4,"rt":$n[1].Vector3,"sn":"world"}]}; }, $n);
    /*CrowdTitan.GameUI+Floater end.*/

    /*CrowdTitan.GameUI+Mark start.*/
    $m("CrowdTitan.GameUI.Mark", function () { return {"td":$n[4].GameUI,"att":1048842,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":".ctor","t":1,"p":[$n[0].Single,$n[1].Color],"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"col","pt":$n[1].Color,"ps":1}],"sn":"$ctor1"},{"a":2,"n":"col","t":4,"rt":$n[1].Color,"sn":"col"},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.GameUI+Mark end.*/

    /*CrowdTitan.GameUI+MarkDot start.*/
    $m("CrowdTitan.GameUI.MarkDot", function () { return {"td":$n[4].GameUI,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"col","t":4,"rt":$n[1].Color,"sn":"col"},{"a":2,"n":"dot","t":4,"rt":$n[1].RectTransform,"sn":"dot"},{"a":2,"n":"inner","t":4,"rt":$n[6].Image,"sn":"inner"},{"a":2,"n":"t","t":4,"rt":$n[0].Single,"sn":"t","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CrowdTitan.GameUI+MarkDot end.*/

    /*CrowdTitan.Merger start.*/
    $m("CrowdTitan.Merger", function () { return {"nested":[$n[4].Merger.Group,$n[4].Merger.Result],"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Merge","is":true,"t":8,"pi":[{"n":"root","pt":$n[1].Transform,"ps":0},{"n":"slice","pt":$n[0].Single,"ps":1},{"n":"destroySources","pt":$n[0].Boolean,"ps":2},{"n":"only","dv":null,"o":true,"pt":$n[3].IList$1(UnityEngine.GameObject),"ps":3}],"sn":"Merge","rt":$n[4].Merger.Result,"p":[$n[1].Transform,$n[0].Single,$n[0].Boolean,$n[3].IList$1(UnityEngine.GameObject)]},{"a":1,"n":"MaxVerts","is":true,"t":4,"rt":$n[0].Int32,"sn":"MaxVerts","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*CrowdTitan.Merger end.*/

    /*CrowdTitan.Merger+Group start.*/
    $m("CrowdTitan.Merger.Group", function () { return {"td":$n[4].Merger,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"mat","t":4,"rt":$n[1].Material,"sn":"mat"},{"a":2,"n":"n","t":4,"rt":$n[3].List$1(UnityEngine.Vector3),"sn":"n","ro":true},{"a":2,"n":"shadows","t":4,"rt":$n[7].ShadowCastingMode,"sn":"shadows","box":function ($v) { return Bridge.box($v, UnityEngine.Rendering.ShadowCastingMode, System.Enum.toStringFn(UnityEngine.Rendering.ShadowCastingMode));}},{"a":2,"n":"t","t":4,"rt":$n[3].List$1(System.Int32),"sn":"t","ro":true},{"a":2,"n":"uv","t":4,"rt":$n[3].List$1(UnityEngine.Vector2),"sn":"uv","ro":true},{"a":2,"n":"v","t":4,"rt":$n[3].List$1(UnityEngine.Vector3),"sn":"v","ro":true}]}; }, $n);
    /*CrowdTitan.Merger+Group end.*/

    /*CrowdTitan.Merger+Result start.*/
    $m("CrowdTitan.Merger.Result", function () { return {"td":$n[4].Merger,"att":1048578,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Undo","t":8,"sn":"Undo","rt":$n[0].Void},{"a":2,"n":"made","t":4,"rt":$n[3].List$1(UnityEngine.GameObject),"sn":"made","ro":true},{"a":2,"n":"sources","t":4,"rt":$n[3].List$1(UnityEngine.GameObject),"sn":"sources","ro":true}]}; }, $n);
    /*CrowdTitan.Merger+Result end.*/

    /*CrowdTitan.MeshPool start.*/
    $m("CrowdTitan.MeshPool", function () { return {"att":1048577,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[$n[0].String,$n[1].Material,$n[0].Boolean],"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"mat","pt":$n[1].Material,"ps":1},{"n":"shadows","pt":$n[0].Boolean,"ps":2}],"sn":"ctor"},{"a":2,"n":"Add","t":8,"pi":[{"n":"mesh","pt":$n[1].Mesh,"ps":0},{"n":"pos","pt":$n[1].Vector3,"ps":1},{"n":"rot","pt":$n[1].Quaternion,"ps":2},{"n":"scale","pt":$n[1].Vector3,"ps":3}],"sn":"Add","rt":$n[0].Void,"p":[$n[1].Mesh,$n[1].Vector3,$n[1].Quaternion,$n[1].Vector3]},{"a":2,"n":"Begin","t":8,"sn":"Begin","rt":$n[0].Void},{"a":2,"n":"End","t":8,"sn":"End","rt":$n[0].Void},{"a":1,"n":"filters","t":4,"rt":$n[3].List$1(UnityEngine.MeshFilter),"sn":"filters","ro":true},{"a":1,"n":"mat","t":4,"rt":$n[1].Material,"sn":"mat","ro":true},{"a":1,"n":"on","t":4,"rt":$n[3].List$1(System.Boolean),"sn":"on","ro":true},{"a":1,"n":"root","t":4,"rt":$n[1].Transform,"sn":"root","ro":true},{"a":1,"n":"shadows","t":4,"rt":$n[0].Boolean,"sn":"shadows","ro":true,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"trs","t":4,"rt":$n[3].List$1(UnityEngine.Transform),"sn":"trs","ro":true},{"a":1,"n":"used","t":4,"rt":$n[0].Int32,"sn":"used","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*CrowdTitan.MeshPool end.*/

    /*CrowdTitan.Sfx start.*/
    $m("CrowdTitan.Sfx", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Make","is":true,"t":8,"pi":[{"n":"name","pt":$n[0].String,"ps":0},{"n":"dur","pt":$n[0].Single,"ps":1},{"n":"f","pt":Function,"ps":2}],"sn":"Make","rt":$n[1].AudioClip,"p":[$n[0].String,$n[0].Single,Function]},{"a":2,"n":"MakeAll","t":8,"sn":"MakeAll","rt":$n[0].Void},{"a":2,"n":"Play","t":8,"pi":[{"n":"c","pt":$n[1].AudioClip,"ps":0},{"n":"vol","dv":1.0,"o":true,"pt":$n[0].Single,"ps":1},{"n":"pitch","dv":1.0,"o":true,"pt":$n[0].Single,"ps":2}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].AudioClip,$n[0].Single,$n[0].Single]},{"a":1,"n":"Sweep","is":true,"t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0},{"n":"f0","pt":$n[0].Single,"ps":1},{"n":"f1","pt":$n[0].Single,"ps":2},{"n":"dur","pt":$n[0].Single,"ps":3}],"sn":"Sweep","rt":$n[0].Single,"p":[$n[0].Single,$n[0].Single,$n[0].Single,$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Tick","t":8,"pi":[{"n":"pitch","dv":1.0,"o":true,"pt":$n[0].Single,"ps":0}],"sn":"Tick","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Capture","is":true,"t":4,"rt":Function,"sn":"Capture"},{"a":2,"n":"Rate","is":true,"t":4,"rt":$n[0].Int32,"sn":"Rate","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"SR","is":true,"t":4,"rt":$n[0].Int32,"sn":"SR","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"boom","t":4,"rt":$n[1].AudioClip,"sn":"boom"},{"a":2,"n":"coin","t":4,"rt":$n[1].AudioClip,"sn":"coin"},{"a":2,"n":"hit","t":4,"rt":$n[1].AudioClip,"sn":"hit"},{"a":1,"n":"lastTick","t":4,"rt":$n[0].Single,"sn":"lastTick","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"lose","t":4,"rt":$n[1].AudioClip,"sn":"lose"},{"a":1,"n":"next","t":4,"rt":$n[0].Int32,"sn":"next","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"pool","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"pool"},{"a":2,"n":"pop","t":4,"rt":$n[1].AudioClip,"sn":"pop"},{"a":2,"n":"roar","t":4,"rt":$n[1].AudioClip,"sn":"roar"},{"a":2,"n":"shatter","t":4,"rt":$n[1].AudioClip,"sn":"shatter"},{"a":2,"n":"smash","t":4,"rt":$n[1].AudioClip,"sn":"smash"},{"a":2,"n":"step","t":4,"rt":$n[1].AudioClip,"sn":"step"},{"a":2,"n":"tick","t":4,"rt":$n[1].AudioClip,"sn":"tick"},{"a":2,"n":"whoosh","t":4,"rt":$n[1].AudioClip,"sn":"whoosh"},{"a":2,"n":"win","t":4,"rt":$n[1].AudioClip,"sn":"win"}]}; }, $n);
    /*CrowdTitan.Sfx end.*/

    }});
