var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.JointSpring' )
  var i741 = data
  i740.spring = i741[0]
  i740.damper = i741[1]
  i740.targetPosition = i741[2]
  return i740
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.JointMotor' )
  var i743 = data
  i742.m_TargetVelocity = i743[0]
  i742.m_Force = i743[1]
  i742.m_FreeSpin = i743[2]
  return i742
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.JointLimits' )
  var i745 = data
  i744.m_Min = i745[0]
  i744.m_Max = i745[1]
  i744.m_Bounciness = i745[2]
  i744.m_BounceMinVelocity = i745[3]
  i744.m_ContactDistance = i745[4]
  i744.minBounce = i745[5]
  i744.maxBounce = i745[6]
  return i744
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.JointDrive' )
  var i747 = data
  i746.m_PositionSpring = i747[0]
  i746.m_PositionDamper = i747[1]
  i746.m_MaximumForce = i747[2]
  i746.m_UseAcceleration = i747[3]
  return i746
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i749 = data
  i748.m_Spring = i749[0]
  i748.m_Damper = i749[1]
  return i748
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i751 = data
  i750.m_Limit = i751[0]
  i750.m_Bounciness = i751[1]
  i750.m_ContactDistance = i751[2]
  return i750
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i752 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i753 = data
  i752.m_ExtremumSlip = i753[0]
  i752.m_ExtremumValue = i753[1]
  i752.m_AsymptoteSlip = i753[2]
  i752.m_AsymptoteValue = i753[3]
  i752.m_Stiffness = i753[4]
  return i752
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i754 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i755 = data
  i754.m_LowerAngle = i755[0]
  i754.m_UpperAngle = i755[1]
  return i754
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i756 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i757 = data
  i756.m_MotorSpeed = i757[0]
  i756.m_MaximumMotorTorque = i757[1]
  return i756
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i758 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i759 = data
  i758.m_DampingRatio = i759[0]
  i758.m_Frequency = i759[1]
  i758.m_Angle = i759[2]
  return i758
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i761 = data
  i760.m_LowerTranslation = i761[0]
  i760.m_UpperTranslation = i761[1]
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i763 = data
  i762.name = i763[0]
  i762.halfPrecision = !!i763[1]
  i762.useSimplification = !!i763[2]
  i762.useUInt32IndexFormat = !!i763[3]
  i762.vertexCount = i763[4]
  i762.aabb = i763[5]
  var i765 = i763[6]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( !!i765[i + 0] );
  }
  i762.streams = i764
  i762.vertices = i763[7]
  var i767 = i763[8]
  var i766 = []
  for(var i = 0; i < i767.length; i += 1) {
    i766.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i767[i + 0]) );
  }
  i762.subMeshes = i766
  var i769 = i763[9]
  var i768 = []
  for(var i = 0; i < i769.length; i += 16) {
    i768.push( new pc.Mat4().setData(i769[i + 0], i769[i + 1], i769[i + 2], i769[i + 3],  i769[i + 4], i769[i + 5], i769[i + 6], i769[i + 7],  i769[i + 8], i769[i + 9], i769[i + 10], i769[i + 11],  i769[i + 12], i769[i + 13], i769[i + 14], i769[i + 15]) );
  }
  i762.bindposes = i768
  var i771 = i763[10]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i771[i + 0]) );
  }
  i762.blendShapes = i770
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i777 = data
  i776.triangles = i777[0]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i783 = data
  i782.name = i783[0]
  var i785 = i783[1]
  var i784 = []
  for(var i = 0; i < i785.length; i += 1) {
    i784.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i785[i + 0]) );
  }
  i782.frames = i784
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i787 = data
  i786.position = new pc.Vec3( i787[0], i787[1], i787[2] )
  i786.scale = new pc.Vec3( i787[3], i787[4], i787[5] )
  i786.rotation = new pc.Quat(i787[6], i787[7], i787[8], i787[9])
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i789 = data
  request.r(i789[0], i789[1], 0, i788, 'animatorController')
  request.r(i789[2], i789[3], 0, i788, 'avatar')
  i788.updateMode = i789[4]
  i788.hasTransformHierarchy = !!i789[5]
  i788.applyRootMotion = !!i789[6]
  var i791 = i789[7]
  var i790 = []
  for(var i = 0; i < i791.length; i += 2) {
  request.r(i791[i + 0], i791[i + 1], 2, i790, '')
  }
  i788.humanBones = i790
  i788.enabled = !!i789[8]
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i795 = data
  i794.name = i795[0]
  i794.tagId = i795[1]
  i794.enabled = !!i795[2]
  i794.isStatic = !!i795[3]
  i794.layer = i795[4]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i797 = data
  request.r(i797[0], i797[1], 0, i796, 'sharedMesh')
  var i799 = i797[2]
  var i798 = []
  for(var i = 0; i < i799.length; i += 2) {
  request.r(i799[i + 0], i799[i + 1], 2, i798, '')
  }
  i796.bones = i798
  i796.updateWhenOffscreen = !!i797[3]
  i796.localBounds = i797[4]
  request.r(i797[5], i797[6], 0, i796, 'rootBone')
  var i801 = i797[7]
  var i800 = []
  for(var i = 0; i < i801.length; i += 1) {
    i800.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i801[i + 0]) );
  }
  i796.blendShapesWeights = i800
  i796.enabled = !!i797[8]
  request.r(i797[9], i797[10], 0, i796, 'sharedMaterial')
  var i803 = i797[11]
  var i802 = []
  for(var i = 0; i < i803.length; i += 2) {
  request.r(i803[i + 0], i803[i + 1], 2, i802, '')
  }
  i796.sharedMaterials = i802
  i796.receiveShadows = !!i797[12]
  i796.shadowCastingMode = i797[13]
  i796.sortingLayerID = i797[14]
  i796.sortingOrder = i797[15]
  i796.lightmapIndex = i797[16]
  i796.lightmapSceneIndex = i797[17]
  i796.lightmapScaleOffset = new pc.Vec4( i797[18], i797[19], i797[20], i797[21] )
  i796.lightProbeUsage = i797[22]
  i796.reflectionProbeUsage = i797[23]
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i807 = data
  i806.weight = i807[0]
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i810 = root || new pc.UnityMaterial()
  var i811 = data
  i810.name = i811[0]
  request.r(i811[1], i811[2], 0, i810, 'shader')
  i810.renderQueue = i811[3]
  i810.enableInstancing = !!i811[4]
  var i813 = i811[5]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i813[i + 0]) );
  }
  i810.floatParameters = i812
  var i815 = i811[6]
  var i814 = []
  for(var i = 0; i < i815.length; i += 1) {
    i814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i815[i + 0]) );
  }
  i810.colorParameters = i814
  var i817 = i811[7]
  var i816 = []
  for(var i = 0; i < i817.length; i += 1) {
    i816.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i817[i + 0]) );
  }
  i810.vectorParameters = i816
  var i819 = i811[8]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i819[i + 0]) );
  }
  i810.textureParameters = i818
  var i821 = i811[9]
  var i820 = []
  for(var i = 0; i < i821.length; i += 1) {
    i820.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i821[i + 0]) );
  }
  i810.materialFlags = i820
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i825 = data
  i824.name = i825[0]
  i824.value = i825[1]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i829 = data
  i828.name = i829[0]
  i828.value = new pc.Color(i829[1], i829[2], i829[3], i829[4])
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i833 = data
  i832.name = i833[0]
  i832.value = new pc.Vec4( i833[1], i833[2], i833[3], i833[4] )
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i837 = data
  i836.name = i837[0]
  request.r(i837[1], i837[2], 0, i836, 'value')
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i841 = data
  i840.name = i841[0]
  i840.enabled = !!i841[1]
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i843 = data
  i842.name = i843[0]
  i842.width = i843[1]
  i842.height = i843[2]
  i842.mipmapCount = i843[3]
  i842.anisoLevel = i843[4]
  i842.filterMode = i843[5]
  i842.hdr = !!i843[6]
  i842.format = i843[7]
  i842.wrapMode = i843[8]
  i842.alphaIsTransparency = !!i843[9]
  i842.alphaSource = i843[10]
  i842.graphicsFormat = i843[11]
  i842.sRGBTexture = !!i843[12]
  i842.desiredColorSpace = i843[13]
  i842.wrapU = i843[14]
  i842.wrapV = i843[15]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i845 = data
  i844.name = i845[0]
  i844.atlasId = i845[1]
  i844.mipmapCount = i845[2]
  i844.hdr = !!i845[3]
  i844.size = i845[4]
  i844.anisoLevel = i845[5]
  i844.filterMode = i845[6]
  var i847 = i845[7]
  var i846 = []
  for(var i = 0; i < i847.length; i += 4) {
    i846.push( UnityEngine.Rect.MinMaxRect(i847[i + 0], i847[i + 1], i847[i + 2], i847[i + 3]) );
  }
  i844.rects = i846
  i844.wrapU = i845[8]
  i844.wrapV = i845[9]
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i851 = data
  i850.name = i851[0]
  i850.index = i851[1]
  i850.startup = !!i851[2]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i853 = data
  i852.aspect = i853[0]
  i852.orthographic = !!i853[1]
  i852.orthographicSize = i853[2]
  i852.backgroundColor = new pc.Color(i853[3], i853[4], i853[5], i853[6])
  i852.nearClipPlane = i853[7]
  i852.farClipPlane = i853[8]
  i852.fieldOfView = i853[9]
  i852.depth = i853[10]
  i852.clearFlags = i853[11]
  i852.cullingMask = i853[12]
  i852.rect = i853[13]
  request.r(i853[14], i853[15], 0, i852, 'targetTexture')
  i852.usePhysicalProperties = !!i853[16]
  i852.focalLength = i853[17]
  i852.sensorSize = new pc.Vec2( i853[18], i853[19] )
  i852.lensShift = new pc.Vec2( i853[20], i853[21] )
  i852.gateFit = i853[22]
  i852.commandBufferCount = i853[23]
  i852.cameraType = i853[24]
  i852.enabled = !!i853[25]
  return i852
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalCameraData"] = function (request, data, root) {
  var i854 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalCameraData' )
  var i855 = data
  i854.m_RenderShadows = !!i855[0]
  i854.m_RequiresDepthTextureOption = i855[1]
  i854.m_RequiresOpaqueTextureOption = i855[2]
  i854.m_CameraType = i855[3]
  var i857 = i855[4]
  var i856 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Camera')))
  for(var i = 0; i < i857.length; i += 2) {
  request.r(i857[i + 0], i857[i + 1], 1, i856, '')
  }
  i854.m_Cameras = i856
  i854.m_RendererIndex = i855[5]
  i854.m_VolumeLayerMask = UnityEngine.LayerMask.FromIntegerValue( i855[6] )
  request.r(i855[7], i855[8], 0, i854, 'm_VolumeTrigger')
  i854.m_VolumeFrameworkUpdateModeOption = i855[9]
  i854.m_RenderPostProcessing = !!i855[10]
  i854.m_Antialiasing = i855[11]
  i854.m_AntialiasingQuality = i855[12]
  i854.m_StopNaN = !!i855[13]
  i854.m_Dithering = !!i855[14]
  i854.m_ClearDepth = !!i855[15]
  i854.m_AllowXRRendering = !!i855[16]
  i854.m_AllowHDROutput = !!i855[17]
  i854.m_UseScreenCoordOverride = !!i855[18]
  i854.m_ScreenSizeOverride = new pc.Vec4( i855[19], i855[20], i855[21], i855[22] )
  i854.m_ScreenCoordScaleBias = new pc.Vec4( i855[23], i855[24], i855[25], i855[26] )
  i854.m_RequiresDepthTexture = !!i855[27]
  i854.m_RequiresColorTexture = !!i855[28]
  i854.m_Version = i855[29]
  i854.m_TaaSettings = request.d('UnityEngine.Rendering.Universal.TemporalAA+Settings', i855[30], i854.m_TaaSettings)
  return i854
}

Deserializers["UnityEngine.Rendering.Universal.TemporalAA+Settings"] = function (request, data, root) {
  var i860 = root || request.c( 'UnityEngine.Rendering.Universal.TemporalAA+Settings' )
  var i861 = data
  i860.m_Quality = i861[0]
  i860.m_FrameInfluence = i861[1]
  i860.m_JitterScale = i861[2]
  i860.m_MipBias = i861[3]
  i860.m_VarianceClampScale = i861[4]
  i860.m_ContrastAdaptiveSharpening = i861[5]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i863 = data
  i862.type = i863[0]
  i862.color = new pc.Color(i863[1], i863[2], i863[3], i863[4])
  i862.cullingMask = i863[5]
  i862.intensity = i863[6]
  i862.range = i863[7]
  i862.spotAngle = i863[8]
  i862.shadows = i863[9]
  i862.shadowNormalBias = i863[10]
  i862.shadowBias = i863[11]
  i862.shadowStrength = i863[12]
  i862.shadowResolution = i863[13]
  i862.lightmapBakeType = i863[14]
  i862.renderMode = i863[15]
  request.r(i863[16], i863[17], 0, i862, 'cookie')
  i862.cookieSize = i863[18]
  i862.shadowNearPlane = i863[19]
  i862.occlusionMaskChannel = i863[20]
  i862.isBaked = !!i863[21]
  i862.mixedLightingMode = i863[22]
  i862.enabled = !!i863[23]
  return i862
}

Deserializers["UnityEngine.Rendering.Volume"] = function (request, data, root) {
  var i864 = root || request.c( 'UnityEngine.Rendering.Volume' )
  var i865 = data
  i864.priority = i865[0]
  i864.blendDistance = i865[1]
  i864.weight = i865[2]
  request.r(i865[3], i865[4], 0, i864, 'sharedProfile')
  i864.m_IsGlobal = !!i865[5]
  return i864
}

Deserializers["CrowdTitan.CrowdTitanGame"] = function (request, data, root) {
  var i866 = root || request.c( 'CrowdTitan.CrowdTitanGame' )
  var i867 = data
  request.r(i867[0], i867[1], 0, i866, 'characters')
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i868 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i869 = data
  i868.ambientIntensity = i869[0]
  i868.reflectionIntensity = i869[1]
  i868.ambientMode = i869[2]
  i868.ambientLight = new pc.Color(i869[3], i869[4], i869[5], i869[6])
  i868.ambientSkyColor = new pc.Color(i869[7], i869[8], i869[9], i869[10])
  i868.ambientGroundColor = new pc.Color(i869[11], i869[12], i869[13], i869[14])
  i868.ambientEquatorColor = new pc.Color(i869[15], i869[16], i869[17], i869[18])
  i868.fogColor = new pc.Color(i869[19], i869[20], i869[21], i869[22])
  i868.fogEndDistance = i869[23]
  i868.fogStartDistance = i869[24]
  i868.fogDensity = i869[25]
  i868.fog = !!i869[26]
  request.r(i869[27], i869[28], 0, i868, 'skybox')
  i868.fogMode = i869[29]
  var i871 = i869[30]
  var i870 = []
  for(var i = 0; i < i871.length; i += 1) {
    i870.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i871[i + 0]) );
  }
  i868.lightmaps = i870
  i868.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i869[31], i868.lightProbes)
  i868.lightmapsMode = i869[32]
  i868.mixedBakeMode = i869[33]
  i868.environmentLightingMode = i869[34]
  i868.ambientProbe = new pc.SphericalHarmonicsL2(i869[35])
  request.r(i869[36], i869[37], 0, i868, 'customReflection')
  request.r(i869[38], i869[39], 0, i868, 'defaultReflection')
  i868.defaultReflectionMode = i869[40]
  i868.defaultReflectionResolution = i869[41]
  i868.sunLightObjectId = i869[42]
  i868.pixelLightCount = i869[43]
  i868.defaultReflectionHDR = !!i869[44]
  i868.hasLightDataAsset = !!i869[45]
  i868.hasManualGenerate = !!i869[46]
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i875 = data
  request.r(i875[0], i875[1], 0, i874, 'lightmapColor')
  request.r(i875[2], i875[3], 0, i874, 'lightmapDirection')
  request.r(i875[4], i875[5], 0, i874, 'shadowMask')
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i876 = root || new UnityEngine.LightProbes()
  var i877 = data
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i884 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i885 = data
  i884.pivot = new pc.Vec2( i885[0], i885[1] )
  i884.anchorMin = new pc.Vec2( i885[2], i885[3] )
  i884.anchorMax = new pc.Vec2( i885[4], i885[5] )
  i884.sizeDelta = new pc.Vec2( i885[6], i885[7] )
  i884.anchoredPosition3D = new pc.Vec3( i885[8], i885[9], i885[10] )
  i884.rotation = new pc.Quat(i885[11], i885[12], i885[13], i885[14])
  i884.scale = new pc.Vec3( i885[15], i885[16], i885[17] )
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i887 = data
  i886.planeDistance = i887[0]
  i886.referencePixelsPerUnit = i887[1]
  i886.isFallbackOverlay = !!i887[2]
  i886.renderMode = i887[3]
  i886.renderOrder = i887[4]
  i886.sortingLayerName = i887[5]
  i886.sortingOrder = i887[6]
  i886.scaleFactor = i887[7]
  request.r(i887[8], i887[9], 0, i886, 'worldCamera')
  i886.overrideSorting = !!i887[10]
  i886.pixelPerfect = !!i887[11]
  i886.targetDisplay = i887[12]
  i886.overridePixelPerfect = !!i887[13]
  i886.enabled = !!i887[14]
  return i886
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i888 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i889 = data
  i888.m_UiScaleMode = i889[0]
  i888.m_ReferencePixelsPerUnit = i889[1]
  i888.m_ScaleFactor = i889[2]
  i888.m_ReferenceResolution = new pc.Vec2( i889[3], i889[4] )
  i888.m_ScreenMatchMode = i889[5]
  i888.m_MatchWidthOrHeight = i889[6]
  i888.m_PhysicalUnit = i889[7]
  i888.m_FallbackScreenDPI = i889[8]
  i888.m_DefaultSpriteDPI = i889[9]
  i888.m_DynamicPixelsPerUnit = i889[10]
  i888.m_PresetInfoIsWorld = !!i889[11]
  return i888
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i890 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i891 = data
  i890.m_IgnoreReversedGraphics = !!i891[0]
  i890.m_BlockingObjects = i891[1]
  i890.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i891[2] )
  return i890
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerCanvas"] = function (request, data, root) {
  var i892 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerCanvas' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'panelPrefab')
  var i895 = i893[2]
  var i894 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIPrefabBundle')))
  for(var i = 0; i < i895.length; i += 1) {
    i894.add(request.d('UnityEngine.Rendering.UI.DebugUIPrefabBundle', i895[i + 0]));
  }
  i892.prefabs = i894
  return i892
}

Deserializers["UnityEngine.Rendering.UI.DebugUIPrefabBundle"] = function (request, data, root) {
  var i898 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIPrefabBundle' )
  var i899 = data
  i898.type = i899[0]
  request.r(i899[1], i899[2], 0, i898, 'prefab')
  return i898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i901 = data
  i900.cullTransparentMesh = !!i901[0]
  return i900
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i902 = root || request.c( 'UnityEngine.UI.Image' )
  var i903 = data
  request.r(i903[0], i903[1], 0, i902, 'm_Sprite')
  i902.m_Type = i903[2]
  i902.m_PreserveAspect = !!i903[3]
  i902.m_FillCenter = !!i903[4]
  i902.m_FillMethod = i903[5]
  i902.m_FillAmount = i903[6]
  i902.m_FillClockwise = !!i903[7]
  i902.m_FillOrigin = i903[8]
  i902.m_UseSpriteMesh = !!i903[9]
  i902.m_PixelsPerUnitMultiplier = i903[10]
  request.r(i903[11], i903[12], 0, i902, 'm_Material')
  i902.m_Maskable = !!i903[13]
  i902.m_Color = new pc.Color(i903[14], i903[15], i903[16], i903[17])
  i902.m_RaycastTarget = !!i903[18]
  i902.m_RaycastPadding = new pc.Vec4( i903[19], i903[20], i903[21], i903[22] )
  return i902
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i904 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i905 = data
  i904.m_Spacing = i905[0]
  i904.m_ChildForceExpandWidth = !!i905[1]
  i904.m_ChildForceExpandHeight = !!i905[2]
  i904.m_ChildControlWidth = !!i905[3]
  i904.m_ChildControlHeight = !!i905[4]
  i904.m_ChildScaleWidth = !!i905[5]
  i904.m_ChildScaleHeight = !!i905[6]
  i904.m_ReverseArrangement = !!i905[7]
  i904.m_Padding = UnityEngine.RectOffset.FromPaddings(i905[8], i905[9], i905[10], i905[11])
  i904.m_ChildAlignment = i905[12]
  return i904
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i906 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i907 = data
  i906.m_HorizontalFit = i907[0]
  i906.m_VerticalFit = i907[1]
  return i906
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerContainer"] = function (request, data, root) {
  var i908 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerContainer' )
  var i909 = data
  request.r(i909[0], i909[1], 0, i908, 'contentHolder')
  return i908
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerPanel"] = function (request, data, root) {
  var i910 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerPanel' )
  var i911 = data
  request.r(i911[0], i911[1], 0, i910, 'nameLabel')
  request.r(i911[2], i911[3], 0, i910, 'scrollRect')
  request.r(i911[4], i911[5], 0, i910, 'viewport')
  request.r(i911[6], i911[7], 0, i910, 'Canvas')
  return i910
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i912 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i913 = data
  i912.m_IgnoreLayout = !!i913[0]
  i912.m_MinWidth = i913[1]
  i912.m_MinHeight = i913[2]
  i912.m_PreferredWidth = i913[3]
  i912.m_PreferredHeight = i913[4]
  i912.m_FlexibleWidth = i913[5]
  i912.m_FlexibleHeight = i913[6]
  i912.m_LayoutPriority = i913[7]
  return i912
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i914 = root || request.c( 'UnityEngine.UI.Button' )
  var i915 = data
  i914.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i915[0], i914.m_OnClick)
  i914.m_Navigation = request.d('UnityEngine.UI.Navigation', i915[1], i914.m_Navigation)
  i914.m_Transition = i915[2]
  i914.m_Colors = request.d('UnityEngine.UI.ColorBlock', i915[3], i914.m_Colors)
  i914.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i915[4], i914.m_SpriteState)
  i914.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i915[5], i914.m_AnimationTriggers)
  i914.m_Interactable = !!i915[6]
  request.r(i915[7], i915[8], 0, i914, 'm_TargetGraphic')
  return i914
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i916 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i917 = data
  i916.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i917[0], i916.m_PersistentCalls)
  return i916
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i918 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i919 = data
  var i921 = i919[0]
  var i920 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i921.length; i += 1) {
    i920.add(request.d('UnityEngine.Events.PersistentCall', i921[i + 0]));
  }
  i918.m_Calls = i920
  return i918
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i924 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i925 = data
  request.r(i925[0], i925[1], 0, i924, 'm_Target')
  i924.m_TargetAssemblyTypeName = i925[2]
  i924.m_MethodName = i925[3]
  i924.m_Mode = i925[4]
  i924.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i925[5], i924.m_Arguments)
  i924.m_CallState = i925[6]
  return i924
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i926 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i927 = data
  request.r(i927[0], i927[1], 0, i926, 'm_ObjectArgument')
  i926.m_ObjectArgumentAssemblyTypeName = i927[2]
  i926.m_IntArgument = i927[3]
  i926.m_FloatArgument = i927[4]
  i926.m_StringArgument = i927[5]
  i926.m_BoolArgument = !!i927[6]
  return i926
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i928 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i929 = data
  i928.m_Mode = i929[0]
  i928.m_WrapAround = !!i929[1]
  request.r(i929[2], i929[3], 0, i928, 'm_SelectOnUp')
  request.r(i929[4], i929[5], 0, i928, 'm_SelectOnDown')
  request.r(i929[6], i929[7], 0, i928, 'm_SelectOnLeft')
  request.r(i929[8], i929[9], 0, i928, 'm_SelectOnRight')
  return i928
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i930 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i931 = data
  i930.m_NormalColor = new pc.Color(i931[0], i931[1], i931[2], i931[3])
  i930.m_HighlightedColor = new pc.Color(i931[4], i931[5], i931[6], i931[7])
  i930.m_PressedColor = new pc.Color(i931[8], i931[9], i931[10], i931[11])
  i930.m_SelectedColor = new pc.Color(i931[12], i931[13], i931[14], i931[15])
  i930.m_DisabledColor = new pc.Color(i931[16], i931[17], i931[18], i931[19])
  i930.m_ColorMultiplier = i931[20]
  i930.m_FadeDuration = i931[21]
  return i930
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i932 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i933 = data
  request.r(i933[0], i933[1], 0, i932, 'm_HighlightedSprite')
  request.r(i933[2], i933[3], 0, i932, 'm_PressedSprite')
  request.r(i933[4], i933[5], 0, i932, 'm_SelectedSprite')
  request.r(i933[6], i933[7], 0, i932, 'm_DisabledSprite')
  return i932
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i934 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i935 = data
  i934.m_NormalTrigger = i935[0]
  i934.m_HighlightedTrigger = i935[1]
  i934.m_PressedTrigger = i935[2]
  i934.m_SelectedTrigger = i935[3]
  i934.m_DisabledTrigger = i935[4]
  return i934
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i936 = root || request.c( 'UnityEngine.UI.Text' )
  var i937 = data
  i936.m_FontData = request.d('UnityEngine.UI.FontData', i937[0], i936.m_FontData)
  i936.m_Text = i937[1]
  request.r(i937[2], i937[3], 0, i936, 'm_Material')
  i936.m_Maskable = !!i937[4]
  i936.m_Color = new pc.Color(i937[5], i937[6], i937[7], i937[8])
  i936.m_RaycastTarget = !!i937[9]
  i936.m_RaycastPadding = new pc.Vec4( i937[10], i937[11], i937[12], i937[13] )
  return i936
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i938 = root || request.c( 'UnityEngine.UI.FontData' )
  var i939 = data
  request.r(i939[0], i939[1], 0, i938, 'm_Font')
  i938.m_FontSize = i939[2]
  i938.m_FontStyle = i939[3]
  i938.m_BestFit = !!i939[4]
  i938.m_MinSize = i939[5]
  i938.m_MaxSize = i939[6]
  i938.m_Alignment = i939[7]
  i938.m_AlignByGeometry = !!i939[8]
  i938.m_RichText = !!i939[9]
  i938.m_HorizontalOverflow = i939[10]
  i938.m_VerticalOverflow = i939[11]
  i938.m_LineSpacing = i939[12]
  return i938
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i941 = data
  request.r(i941[0], i941[1], 0, i940, 'm_Content')
  i940.m_Horizontal = !!i941[2]
  i940.m_Vertical = !!i941[3]
  i940.m_MovementType = i941[4]
  i940.m_Elasticity = i941[5]
  i940.m_Inertia = !!i941[6]
  i940.m_DecelerationRate = i941[7]
  i940.m_ScrollSensitivity = i941[8]
  request.r(i941[9], i941[10], 0, i940, 'm_Viewport')
  request.r(i941[11], i941[12], 0, i940, 'm_HorizontalScrollbar')
  request.r(i941[13], i941[14], 0, i940, 'm_VerticalScrollbar')
  i940.m_HorizontalScrollbarVisibility = i941[15]
  i940.m_VerticalScrollbarVisibility = i941[16]
  i940.m_HorizontalScrollbarSpacing = i941[17]
  i940.m_VerticalScrollbarSpacing = i941[18]
  i940.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i941[19], i940.m_OnValueChanged)
  return i940
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i942 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i943 = data
  i942.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i943[0], i942.m_PersistentCalls)
  return i942
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i944 = root || request.c( 'UnityEngine.UI.Mask' )
  var i945 = data
  i944.m_ShowMaskGraphic = !!i945[0]
  return i944
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'm_HandleRect')
  i946.m_Direction = i947[2]
  i946.m_Value = i947[3]
  i946.m_Size = i947[4]
  i946.m_NumberOfSteps = i947[5]
  i946.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i947[6], i946.m_OnValueChanged)
  i946.m_Navigation = request.d('UnityEngine.UI.Navigation', i947[7], i946.m_Navigation)
  i946.m_Transition = i947[8]
  i946.m_Colors = request.d('UnityEngine.UI.ColorBlock', i947[9], i946.m_Colors)
  i946.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i947[10], i946.m_SpriteState)
  i946.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i947[11], i946.m_AnimationTriggers)
  i946.m_Interactable = !!i947[12]
  request.r(i947[13], i947[14], 0, i946, 'm_TargetGraphic')
  return i946
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i948 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i949 = data
  i948.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i949[0], i948.m_PersistentCalls)
  return i948
}

Deserializers["UnityEngine.EventSystems.EventTrigger"] = function (request, data, root) {
  var i950 = root || request.c( 'UnityEngine.EventSystems.EventTrigger' )
  var i951 = data
  var i953 = i951[0]
  var i952 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.EventSystems.EventTrigger+Entry')))
  for(var i = 0; i < i953.length; i += 1) {
    i952.add(request.d('UnityEngine.EventSystems.EventTrigger+Entry', i953[i + 0]));
  }
  i950.m_Delegates = i952
  return i950
}

Deserializers["UnityEngine.EventSystems.EventTrigger+Entry"] = function (request, data, root) {
  var i956 = root || request.c( 'UnityEngine.EventSystems.EventTrigger+Entry' )
  var i957 = data
  i956.eventID = i957[0]
  i956.callback = request.d('UnityEngine.EventSystems.EventTrigger+TriggerEvent', i957[1], i956.callback)
  return i956
}

Deserializers["UnityEngine.EventSystems.EventTrigger+TriggerEvent"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.EventSystems.EventTrigger+TriggerEvent' )
  var i959 = data
  i958.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i959[0], i958.m_PersistentCalls)
  return i958
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerValue"] = function (request, data, root) {
  var i960 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerValue' )
  var i961 = data
  request.r(i961[0], i961[1], 0, i960, 'nameLabel')
  request.r(i961[2], i961[3], 0, i960, 'valueLabel')
  i960.colorDefault = new pc.Color(i961[4], i961[5], i961[6], i961[7])
  i960.colorSelected = new pc.Color(i961[8], i961[9], i961[10], i961[11])
  return i960
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerToggle"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerToggle' )
  var i963 = data
  request.r(i963[0], i963[1], 0, i962, 'nameLabel')
  request.r(i963[2], i963[3], 0, i962, 'valueToggle')
  request.r(i963[4], i963[5], 0, i962, 'checkmarkImage')
  i962.colorDefault = new pc.Color(i963[6], i963[7], i963[8], i963[9])
  i962.colorSelected = new pc.Color(i963[10], i963[11], i963[12], i963[13])
  return i962
}

Deserializers["UnityEngine.UI.Toggle"] = function (request, data, root) {
  var i964 = root || request.c( 'UnityEngine.UI.Toggle' )
  var i965 = data
  i964.toggleTransition = i965[0]
  request.r(i965[1], i965[2], 0, i964, 'graphic')
  i964.onValueChanged = request.d('UnityEngine.UI.Toggle+ToggleEvent', i965[3], i964.onValueChanged)
  request.r(i965[4], i965[5], 0, i964, 'm_Group')
  i964.m_IsOn = !!i965[6]
  i964.m_Navigation = request.d('UnityEngine.UI.Navigation', i965[7], i964.m_Navigation)
  i964.m_Transition = i965[8]
  i964.m_Colors = request.d('UnityEngine.UI.ColorBlock', i965[9], i964.m_Colors)
  i964.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i965[10], i964.m_SpriteState)
  i964.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i965[11], i964.m_AnimationTriggers)
  i964.m_Interactable = !!i965[12]
  request.r(i965[13], i965[14], 0, i964, 'm_TargetGraphic')
  return i964
}

Deserializers["UnityEngine.UI.Toggle+ToggleEvent"] = function (request, data, root) {
  var i966 = root || request.c( 'UnityEngine.UI.Toggle+ToggleEvent' )
  var i967 = data
  i966.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i967[0], i966.m_PersistentCalls)
  return i966
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIntField"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIntField' )
  var i969 = data
  request.r(i969[0], i969[1], 0, i968, 'nameLabel')
  request.r(i969[2], i969[3], 0, i968, 'valueLabel')
  i968.colorDefault = new pc.Color(i969[4], i969[5], i969[6], i969[7])
  i968.colorSelected = new pc.Color(i969[8], i969[9], i969[10], i969[11])
  return i968
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerUIntField"] = function (request, data, root) {
  var i970 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerUIntField' )
  var i971 = data
  request.r(i971[0], i971[1], 0, i970, 'nameLabel')
  request.r(i971[2], i971[3], 0, i970, 'valueLabel')
  i970.colorDefault = new pc.Color(i971[4], i971[5], i971[6], i971[7])
  i970.colorSelected = new pc.Color(i971[8], i971[9], i971[10], i971[11])
  return i970
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerFloatField"] = function (request, data, root) {
  var i972 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerFloatField' )
  var i973 = data
  request.r(i973[0], i973[1], 0, i972, 'nameLabel')
  request.r(i973[2], i973[3], 0, i972, 'valueLabel')
  i972.colorDefault = new pc.Color(i973[4], i973[5], i973[6], i973[7])
  i972.colorSelected = new pc.Color(i973[8], i973[9], i973[10], i973[11])
  return i972
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerEnumField"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerEnumField' )
  var i975 = data
  request.r(i975[0], i975[1], 0, i974, 'nextButtonText')
  request.r(i975[2], i975[3], 0, i974, 'previousButtonText')
  request.r(i975[4], i975[5], 0, i974, 'nameLabel')
  request.r(i975[6], i975[7], 0, i974, 'valueLabel')
  i974.colorDefault = new pc.Color(i975[8], i975[9], i975[10], i975[11])
  i974.colorSelected = new pc.Color(i975[12], i975[13], i975[14], i975[15])
  return i974
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerButton"] = function (request, data, root) {
  var i976 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerButton' )
  var i977 = data
  request.r(i977[0], i977[1], 0, i976, 'nameLabel')
  i976.colorDefault = new pc.Color(i977[2], i977[3], i977[4], i977[5])
  i976.colorSelected = new pc.Color(i977[6], i977[7], i977[8], i977[9])
  return i976
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerFoldout"] = function (request, data, root) {
  var i978 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerFoldout' )
  var i979 = data
  request.r(i979[0], i979[1], 0, i978, 'nameLabel')
  request.r(i979[2], i979[3], 0, i978, 'valueToggle')
  i978.colorDefault = new pc.Color(i979[4], i979[5], i979[6], i979[7])
  i978.colorSelected = new pc.Color(i979[8], i979[9], i979[10], i979[11])
  return i978
}

Deserializers["UnityEngine.Rendering.UI.UIFoldout"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.Rendering.UI.UIFoldout' )
  var i981 = data
  request.r(i981[0], i981[1], 0, i980, 'content')
  request.r(i981[2], i981[3], 0, i980, 'arrowOpened')
  request.r(i981[4], i981[5], 0, i980, 'arrowClosed')
  i980.toggleTransition = i981[6]
  request.r(i981[7], i981[8], 0, i980, 'graphic')
  i980.onValueChanged = request.d('UnityEngine.UI.Toggle+ToggleEvent', i981[9], i980.onValueChanged)
  request.r(i981[10], i981[11], 0, i980, 'm_Group')
  i980.m_IsOn = !!i981[12]
  i980.m_Navigation = request.d('UnityEngine.UI.Navigation', i981[13], i980.m_Navigation)
  i980.m_Transition = i981[14]
  i980.m_Colors = request.d('UnityEngine.UI.ColorBlock', i981[15], i980.m_Colors)
  i980.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i981[16], i980.m_SpriteState)
  i980.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i981[17], i980.m_AnimationTriggers)
  i980.m_Interactable = !!i981[18]
  request.r(i981[19], i981[20], 0, i980, 'm_TargetGraphic')
  return i980
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerColor"] = function (request, data, root) {
  var i982 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerColor' )
  var i983 = data
  request.r(i983[0], i983[1], 0, i982, 'nameLabel')
  request.r(i983[2], i983[3], 0, i982, 'valueToggle')
  request.r(i983[4], i983[5], 0, i982, 'colorImage')
  request.r(i983[6], i983[7], 0, i982, 'fieldR')
  request.r(i983[8], i983[9], 0, i982, 'fieldG')
  request.r(i983[10], i983[11], 0, i982, 'fieldB')
  request.r(i983[12], i983[13], 0, i982, 'fieldA')
  i982.colorDefault = new pc.Color(i983[14], i983[15], i983[16], i983[17])
  i982.colorSelected = new pc.Color(i983[18], i983[19], i983[20], i983[21])
  return i982
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField"] = function (request, data, root) {
  var i984 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField' )
  var i985 = data
  request.r(i985[0], i985[1], 0, i984, 'nameLabel')
  request.r(i985[2], i985[3], 0, i984, 'valueLabel')
  i984.colorDefault = new pc.Color(i985[4], i985[5], i985[6], i985[7])
  i984.colorSelected = new pc.Color(i985[8], i985[9], i985[10], i985[11])
  return i984
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector2"] = function (request, data, root) {
  var i986 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector2' )
  var i987 = data
  request.r(i987[0], i987[1], 0, i986, 'nameLabel')
  request.r(i987[2], i987[3], 0, i986, 'valueToggle')
  request.r(i987[4], i987[5], 0, i986, 'fieldX')
  request.r(i987[6], i987[7], 0, i986, 'fieldY')
  i986.colorDefault = new pc.Color(i987[8], i987[9], i987[10], i987[11])
  i986.colorSelected = new pc.Color(i987[12], i987[13], i987[14], i987[15])
  return i986
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector3"] = function (request, data, root) {
  var i988 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector3' )
  var i989 = data
  request.r(i989[0], i989[1], 0, i988, 'nameLabel')
  request.r(i989[2], i989[3], 0, i988, 'valueToggle')
  request.r(i989[4], i989[5], 0, i988, 'fieldX')
  request.r(i989[6], i989[7], 0, i988, 'fieldY')
  request.r(i989[8], i989[9], 0, i988, 'fieldZ')
  i988.colorDefault = new pc.Color(i989[10], i989[11], i989[12], i989[13])
  i988.colorSelected = new pc.Color(i989[14], i989[15], i989[16], i989[17])
  return i988
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector4"] = function (request, data, root) {
  var i990 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector4' )
  var i991 = data
  request.r(i991[0], i991[1], 0, i990, 'nameLabel')
  request.r(i991[2], i991[3], 0, i990, 'valueToggle')
  request.r(i991[4], i991[5], 0, i990, 'fieldX')
  request.r(i991[6], i991[7], 0, i990, 'fieldY')
  request.r(i991[8], i991[9], 0, i990, 'fieldZ')
  request.r(i991[10], i991[11], 0, i990, 'fieldW')
  i990.colorDefault = new pc.Color(i991[12], i991[13], i991[14], i991[15])
  i990.colorSelected = new pc.Color(i991[16], i991[17], i991[18], i991[19])
  return i990
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVBox"] = function (request, data, root) {
  var i992 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVBox' )
  var i993 = data
  i992.colorDefault = new pc.Color(i993[0], i993[1], i993[2], i993[3])
  i992.colorSelected = new pc.Color(i993[4], i993[5], i993[6], i993[7])
  return i992
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i994 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i995 = data
  i994.m_Spacing = i995[0]
  i994.m_ChildForceExpandWidth = !!i995[1]
  i994.m_ChildForceExpandHeight = !!i995[2]
  i994.m_ChildControlWidth = !!i995[3]
  i994.m_ChildControlHeight = !!i995[4]
  i994.m_ChildScaleWidth = !!i995[5]
  i994.m_ChildScaleHeight = !!i995[6]
  i994.m_ReverseArrangement = !!i995[7]
  i994.m_Padding = UnityEngine.RectOffset.FromPaddings(i995[8], i995[9], i995[10], i995[11])
  i994.m_ChildAlignment = i995[12]
  return i994
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerHBox"] = function (request, data, root) {
  var i996 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerHBox' )
  var i997 = data
  i996.colorDefault = new pc.Color(i997[0], i997[1], i997[2], i997[3])
  i996.colorSelected = new pc.Color(i997[4], i997[5], i997[6], i997[7])
  return i996
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerGroup"] = function (request, data, root) {
  var i998 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerGroup' )
  var i999 = data
  request.r(i999[0], i999[1], 0, i998, 'nameLabel')
  request.r(i999[2], i999[3], 0, i998, 'header')
  i998.colorDefault = new pc.Color(i999[4], i999[5], i999[6], i999[7])
  i998.colorSelected = new pc.Color(i999[8], i999[9], i999[10], i999[11])
  return i998
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerBitField"] = function (request, data, root) {
  var i1000 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerBitField' )
  var i1001 = data
  request.r(i1001[0], i1001[1], 0, i1000, 'nameLabel')
  request.r(i1001[2], i1001[3], 0, i1000, 'valueToggle')
  var i1003 = i1001[4]
  var i1002 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle')))
  for(var i = 0; i < i1003.length; i += 2) {
  request.r(i1003[i + 0], i1003[i + 1], 1, i1002, '')
  }
  i1000.toggles = i1002
  i1000.colorDefault = new pc.Color(i1001[5], i1001[6], i1001[7], i1001[8])
  i1000.colorSelected = new pc.Color(i1001[9], i1001[10], i1001[11], i1001[12])
  return i1000
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle"] = function (request, data, root) {
  var i1006 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle' )
  var i1007 = data
  request.r(i1007[0], i1007[1], 0, i1006, 'nameLabel')
  request.r(i1007[2], i1007[3], 0, i1006, 'valueToggle')
  request.r(i1007[4], i1007[5], 0, i1006, 'checkmarkImage')
  i1006.colorDefault = new pc.Color(i1007[6], i1007[7], i1007[8], i1007[9])
  i1006.colorSelected = new pc.Color(i1007[10], i1007[11], i1007[12], i1007[13])
  return i1006
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory"] = function (request, data, root) {
  var i1008 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory' )
  var i1009 = data
  request.r(i1009[0], i1009[1], 0, i1008, 'nameLabel')
  request.r(i1009[2], i1009[3], 0, i1008, 'valueToggle')
  request.r(i1009[4], i1009[5], 0, i1008, 'checkmarkImage')
  i1008.colorDefault = new pc.Color(i1009[6], i1009[7], i1009[8], i1009[9])
  i1008.colorSelected = new pc.Color(i1009[10], i1009[11], i1009[12], i1009[13])
  return i1008
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory"] = function (request, data, root) {
  var i1010 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory' )
  var i1011 = data
  request.r(i1011[0], i1011[1], 0, i1010, 'nextButtonText')
  request.r(i1011[2], i1011[3], 0, i1010, 'previousButtonText')
  request.r(i1011[4], i1011[5], 0, i1010, 'nameLabel')
  request.r(i1011[6], i1011[7], 0, i1010, 'valueLabel')
  i1010.colorDefault = new pc.Color(i1011[8], i1011[9], i1011[10], i1011[11])
  i1010.colorSelected = new pc.Color(i1011[12], i1011[13], i1011[14], i1011[15])
  return i1010
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerRow"] = function (request, data, root) {
  var i1012 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerRow' )
  var i1013 = data
  request.r(i1013[0], i1013[1], 0, i1012, 'nameLabel')
  request.r(i1013[2], i1013[3], 0, i1012, 'valueToggle')
  i1012.colorDefault = new pc.Color(i1013[4], i1013[5], i1013[6], i1013[7])
  i1012.colorSelected = new pc.Color(i1013[8], i1013[9], i1013[10], i1013[11])
  return i1012
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerMessageBox"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerMessageBox' )
  var i1015 = data
  request.r(i1015[0], i1015[1], 0, i1014, 'nameLabel')
  i1014.colorDefault = new pc.Color(i1015[2], i1015[3], i1015[4], i1015[5])
  i1014.colorSelected = new pc.Color(i1015[6], i1015[7], i1015[8], i1015[9])
  return i1014
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerProgressBar"] = function (request, data, root) {
  var i1016 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerProgressBar' )
  var i1017 = data
  request.r(i1017[0], i1017[1], 0, i1016, 'nameLabel')
  request.r(i1017[2], i1017[3], 0, i1016, 'valueLabel')
  request.r(i1017[4], i1017[5], 0, i1016, 'progressBarRect')
  i1016.colorDefault = new pc.Color(i1017[6], i1017[7], i1017[8], i1017[9])
  i1016.colorSelected = new pc.Color(i1017[10], i1017[11], i1017[12], i1017[13])
  return i1016
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerValueTuple"] = function (request, data, root) {
  var i1018 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerValueTuple' )
  var i1019 = data
  request.r(i1019[0], i1019[1], 0, i1018, 'nameLabel')
  request.r(i1019[2], i1019[3], 0, i1018, 'valueLabel')
  i1018.colorDefault = new pc.Color(i1019[4], i1019[5], i1019[6], i1019[7])
  i1018.colorSelected = new pc.Color(i1019[8], i1019[9], i1019[10], i1019[11])
  return i1018
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObject"] = function (request, data, root) {
  var i1020 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObject' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'nameLabel')
  request.r(i1021[2], i1021[3], 0, i1020, 'valueLabel')
  i1020.colorDefault = new pc.Color(i1021[4], i1021[5], i1021[6], i1021[7])
  i1020.colorSelected = new pc.Color(i1021[8], i1021[9], i1021[10], i1021[11])
  return i1020
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObjectList"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObjectList' )
  var i1023 = data
  request.r(i1023[0], i1023[1], 0, i1022, 'nextButtonText')
  request.r(i1023[2], i1023[3], 0, i1022, 'previousButtonText')
  request.r(i1023[4], i1023[5], 0, i1022, 'nameLabel')
  request.r(i1023[6], i1023[7], 0, i1022, 'valueLabel')
  i1022.colorDefault = new pc.Color(i1023[8], i1023[9], i1023[10], i1023[11])
  i1022.colorSelected = new pc.Color(i1023[12], i1023[13], i1023[14], i1023[15])
  return i1022
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField"] = function (request, data, root) {
  var i1024 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField' )
  var i1025 = data
  request.r(i1025[0], i1025[1], 0, i1024, 'nextButtonText')
  request.r(i1025[2], i1025[3], 0, i1024, 'previousButtonText')
  request.r(i1025[4], i1025[5], 0, i1024, 'nameLabel')
  request.r(i1025[6], i1025[7], 0, i1024, 'valueLabel')
  i1024.colorDefault = new pc.Color(i1025[8], i1025[9], i1025[10], i1025[11])
  i1024.colorSelected = new pc.Color(i1025[12], i1025[13], i1025[14], i1025[15])
  return i1024
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField"] = function (request, data, root) {
  var i1026 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'nameLabel')
  request.r(i1027[2], i1027[3], 0, i1026, 'valueToggle')
  var i1029 = i1027[4]
  var i1028 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle')))
  for(var i = 0; i < i1029.length; i += 2) {
  request.r(i1029[i + 0], i1029[i + 1], 1, i1028, '')
  }
  i1026.toggles = i1028
  i1026.colorDefault = new pc.Color(i1027[5], i1027[6], i1027[7], i1027[8])
  i1026.colorSelected = new pc.Color(i1027[9], i1027[10], i1027[11], i1027[12])
  return i1026
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas"] = function (request, data, root) {
  var i1030 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas' )
  var i1031 = data
  request.r(i1031[0], i1031[1], 0, i1030, 'panel')
  request.r(i1031[2], i1031[3], 0, i1030, 'valuePrefab')
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset' )
  var i1033 = data
  i1032.AdditionalLightsRenderingMode = i1033[0]
  i1032.LightRenderingMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode', i1033[1], i1032.LightRenderingMode)
  i1032.MainLightRenderingModeValue = i1033[2]
  i1032.SupportsMainLightShadows = !!i1033[3]
  i1032.MixedLightingSupported = !!i1033[4]
  i1032.MainLightShadowmapResolutionValue = i1033[5]
  i1032.SupportsSoftShadows = !!i1033[6]
  i1032.SoftShadowQualityValue = i1033[7]
  i1032.ShadowDistance = i1033[8]
  i1032.ShadowCascadeCount = i1033[9]
  i1032.Cascade2Split = i1033[10]
  i1032.Cascade3Split = new pc.Vec2( i1033[11], i1033[12] )
  i1032.Cascade4Split = new pc.Vec3( i1033[13], i1033[14], i1033[15] )
  i1032.CascadeBorder = i1033[16]
  i1032.ShadowDepthBias = i1033[17]
  i1032.ShadowNormalBias = i1033[18]
  i1032.RequireDepthTexture = !!i1033[19]
  i1032.RequireOpaqueTexture = !!i1033[20]
  i1032.scriptableRendererData = request.d('Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData', i1033[21], i1032.scriptableRendererData)
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode"] = function (request, data, root) {
  var i1034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode' )
  var i1035 = data
  i1034.Disabled = i1035[0]
  i1034.PerVertex = i1035[1]
  i1034.PerPixel = i1035[2]
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData"] = function (request, data, root) {
  var i1036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData' )
  var i1037 = data
  i1036.opaqueLayerMask = i1037[0]
  i1036.transparentLayerMask = i1037[1]
  var i1039 = i1037[2]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 1) {
    i1038.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects', i1039[i + 0]) );
  }
  i1036.RenderObjectsFeatures = i1038
  i1036.name = i1037[3]
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects"] = function (request, data, root) {
  var i1042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects' )
  var i1043 = data
  i1042.settings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings', i1043[0], i1042.settings)
  i1042.name = i1043[1]
  i1042.typeName = i1043[2]
  return i1042
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1044 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1045 = data
  var i1047 = i1045[0]
  var i1046 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1047.length; i += 1) {
    i1046.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1047[i + 0]));
  }
  i1044.ShaderCompilationErrors = i1046
  i1044.name = i1045[1]
  i1044.guid = i1045[2]
  var i1049 = i1045[3]
  var i1048 = []
  for(var i = 0; i < i1049.length; i += 1) {
    i1048.push( i1049[i + 0] );
  }
  i1044.shaderDefinedKeywords = i1048
  var i1051 = i1045[4]
  var i1050 = []
  for(var i = 0; i < i1051.length; i += 1) {
    i1050.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1051[i + 0]) );
  }
  i1044.passes = i1050
  var i1053 = i1045[5]
  var i1052 = []
  for(var i = 0; i < i1053.length; i += 1) {
    i1052.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1053[i + 0]) );
  }
  i1044.usePasses = i1052
  var i1055 = i1045[6]
  var i1054 = []
  for(var i = 0; i < i1055.length; i += 1) {
    i1054.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1055[i + 0]) );
  }
  i1044.defaultParameterValues = i1054
  request.r(i1045[7], i1045[8], 0, i1044, 'unityFallbackShader')
  i1044.readDepth = !!i1045[9]
  i1044.hasDepthOnlyPass = !!i1045[10]
  i1044.isCreatedByShaderGraph = !!i1045[11]
  i1044.disableBatching = !!i1045[12]
  i1044.compiled = !!i1045[13]
  return i1044
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1059 = data
  i1058.shaderName = i1059[0]
  i1058.errorMessage = i1059[1]
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1064 = root || new pc.UnityShaderPass()
  var i1065 = data
  i1064.id = i1065[0]
  i1064.subShaderIndex = i1065[1]
  i1064.name = i1065[2]
  i1064.passType = i1065[3]
  i1064.grabPassTextureName = i1065[4]
  i1064.usePass = !!i1065[5]
  i1064.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[6], i1064.zTest)
  i1064.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[7], i1064.zWrite)
  i1064.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[8], i1064.culling)
  i1064.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1065[9], i1064.blending)
  i1064.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1065[10], i1064.alphaBlending)
  i1064.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[11], i1064.colorWriteMask)
  i1064.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[12], i1064.offsetUnits)
  i1064.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[13], i1064.offsetFactor)
  i1064.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[14], i1064.stencilRef)
  i1064.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[15], i1064.stencilReadMask)
  i1064.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1065[16], i1064.stencilWriteMask)
  i1064.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1065[17], i1064.stencilOp)
  i1064.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1065[18], i1064.stencilOpFront)
  i1064.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1065[19], i1064.stencilOpBack)
  var i1067 = i1065[20]
  var i1066 = []
  for(var i = 0; i < i1067.length; i += 1) {
    i1066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1067[i + 0]) );
  }
  i1064.tags = i1066
  var i1069 = i1065[21]
  var i1068 = []
  for(var i = 0; i < i1069.length; i += 1) {
    i1068.push( i1069[i + 0] );
  }
  i1064.passDefinedKeywords = i1068
  var i1071 = i1065[22]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 1) {
    i1070.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1071[i + 0]) );
  }
  i1064.passDefinedKeywordGroups = i1070
  var i1073 = i1065[23]
  var i1072 = []
  for(var i = 0; i < i1073.length; i += 1) {
    i1072.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1073[i + 0]) );
  }
  i1064.variants = i1072
  var i1075 = i1065[24]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 1) {
    i1074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1075[i + 0]) );
  }
  i1064.excludedVariants = i1074
  i1064.hasDepthReader = !!i1065[25]
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1076 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1077 = data
  i1076.val = i1077[0]
  i1076.name = i1077[1]
  return i1076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1079 = data
  i1078.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1079[0], i1078.src)
  i1078.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1079[1], i1078.dst)
  i1078.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1079[2], i1078.op)
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1080 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1081 = data
  i1080.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1081[0], i1080.pass)
  i1080.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1081[1], i1080.fail)
  i1080.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1081[2], i1080.zFail)
  i1080.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1081[3], i1080.comp)
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1085 = data
  i1084.name = i1085[0]
  i1084.value = i1085[1]
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1089 = data
  var i1091 = i1089[0]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( i1091[i + 0] );
  }
  i1088.keywords = i1090
  i1088.hasDiscard = !!i1089[1]
  return i1088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1095 = data
  i1094.passId = i1095[0]
  i1094.subShaderIndex = i1095[1]
  var i1097 = i1095[2]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( i1097[i + 0] );
  }
  i1094.keywords = i1096
  i1094.vertexProgram = i1095[3]
  i1094.fragmentProgram = i1095[4]
  i1094.exportedForWebGl2 = !!i1095[5]
  i1094.readDepth = !!i1095[6]
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1101 = data
  request.r(i1101[0], i1101[1], 0, i1100, 'shader')
  i1100.pass = i1101[2]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1105 = data
  i1104.name = i1105[0]
  i1104.type = i1105[1]
  i1104.value = new pc.Vec4( i1105[2], i1105[3], i1105[4], i1105[5] )
  i1104.textureValue = i1105[6]
  i1104.shaderPropertyFlag = i1105[7]
  return i1104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1107 = data
  i1106.name = i1107[0]
  request.r(i1107[1], i1107[2], 0, i1106, 'texture')
  i1106.aabb = i1107[3]
  i1106.vertices = i1107[4]
  i1106.triangles = i1107[5]
  i1106.textureRect = UnityEngine.Rect.MinMaxRect(i1107[6], i1107[7], i1107[8], i1107[9])
  i1106.packedRect = UnityEngine.Rect.MinMaxRect(i1107[10], i1107[11], i1107[12], i1107[13])
  i1106.border = new pc.Vec4( i1107[14], i1107[15], i1107[16], i1107[17] )
  i1106.transparency = i1107[18]
  i1106.bounds = i1107[19]
  i1106.pixelsPerUnit = i1107[20]
  i1106.textureWidth = i1107[21]
  i1106.textureHeight = i1107[22]
  i1106.nativeSize = new pc.Vec2( i1107[23], i1107[24] )
  i1106.pivot = new pc.Vec2( i1107[25], i1107[26] )
  i1106.textureRectOffset = new pc.Vec2( i1107[27], i1107[28] )
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1109 = data
  i1108.name = i1109[0]
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1111 = data
  i1110.name = i1111[0]
  i1110.wrapMode = i1111[1]
  i1110.isLooping = !!i1111[2]
  i1110.length = i1111[3]
  var i1113 = i1111[4]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1113[i + 0]) );
  }
  i1110.curves = i1112
  var i1115 = i1111[5]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1115[i + 0]) );
  }
  i1110.events = i1114
  i1110.halfPrecision = !!i1111[6]
  i1110._frameRate = i1111[7]
  i1110.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1111[8], i1110.localBounds)
  i1110.hasMuscleCurves = !!i1111[9]
  var i1117 = i1111[10]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( i1117[i + 0] );
  }
  i1110.clipMuscleConstant = i1116
  i1110.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1111[11], i1110.clipBindingConstant)
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1121 = data
  i1120.path = i1121[0]
  i1120.hash = i1121[1]
  i1120.componentType = i1121[2]
  i1120.property = i1121[3]
  i1120.keys = i1121[4]
  var i1123 = i1121[5]
  var i1122 = []
  for(var i = 0; i < i1123.length; i += 1) {
    i1122.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1123[i + 0]) );
  }
  i1120.objectReferenceKeys = i1122
  return i1120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1127 = data
  i1126.functionName = i1127[0]
  i1126.floatParameter = i1127[1]
  i1126.intParameter = i1127[2]
  i1126.stringParameter = i1127[3]
  request.r(i1127[4], i1127[5], 0, i1126, 'objectReferenceParameter')
  i1126.time = i1127[6]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1129 = data
  i1128.center = new pc.Vec3( i1129[0], i1129[1], i1129[2] )
  i1128.extends = new pc.Vec3( i1129[3], i1129[4], i1129[5] )
  return i1128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1133 = data
  var i1135 = i1133[0]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 1) {
    i1134.push( i1135[i + 0] );
  }
  i1132.genericBindings = i1134
  var i1137 = i1133[1]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 1) {
    i1136.push( i1137[i + 0] );
  }
  i1132.pptrCurveMapping = i1136
  return i1132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1139 = data
  i1138.name = i1139[0]
  i1138.ascent = i1139[1]
  i1138.originalLineHeight = i1139[2]
  i1138.fontSize = i1139[3]
  var i1141 = i1139[4]
  var i1140 = []
  for(var i = 0; i < i1141.length; i += 1) {
    i1140.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1141[i + 0]) );
  }
  i1138.characterInfo = i1140
  request.r(i1139[5], i1139[6], 0, i1138, 'texture')
  i1138.originalFontSize = i1139[7]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1145 = data
  i1144.index = i1145[0]
  i1144.advance = i1145[1]
  i1144.bearing = i1145[2]
  i1144.glyphWidth = i1145[3]
  i1144.glyphHeight = i1145[4]
  i1144.minX = i1145[5]
  i1144.maxX = i1145[6]
  i1144.minY = i1145[7]
  i1144.maxY = i1145[8]
  i1144.uvBottomLeftX = i1145[9]
  i1144.uvBottomLeftY = i1145[10]
  i1144.uvBottomRightX = i1145[11]
  i1144.uvBottomRightY = i1145[12]
  i1144.uvTopLeftX = i1145[13]
  i1144.uvTopLeftY = i1145[14]
  i1144.uvTopRightX = i1145[15]
  i1144.uvTopRightY = i1145[16]
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1147 = data
  i1146.name = i1147[0]
  var i1149 = i1147[1]
  var i1148 = []
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1149[i + 0]) );
  }
  i1146.layers = i1148
  var i1151 = i1147[2]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 1) {
    i1150.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1151[i + 0]) );
  }
  i1146.parameters = i1150
  i1146.animationClips = i1147[3]
  i1146.avatarUnsupported = i1147[4]
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1155 = data
  i1154.name = i1155[0]
  i1154.defaultWeight = i1155[1]
  i1154.blendingMode = i1155[2]
  i1154.avatarMask = i1155[3]
  i1154.syncedLayerIndex = i1155[4]
  i1154.syncedLayerAffectsTiming = !!i1155[5]
  i1154.syncedLayers = i1155[6]
  i1154.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1155[7], i1154.stateMachine)
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1157 = data
  i1156.id = i1157[0]
  i1156.name = i1157[1]
  i1156.path = i1157[2]
  var i1159 = i1157[3]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1159[i + 0]) );
  }
  i1156.states = i1158
  var i1161 = i1157[4]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1161[i + 0]) );
  }
  i1156.machines = i1160
  var i1163 = i1157[5]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1163[i + 0]) );
  }
  i1156.entryStateTransitions = i1162
  var i1165 = i1157[6]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1165[i + 0]) );
  }
  i1156.exitStateTransitions = i1164
  var i1167 = i1157[7]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1167[i + 0]) );
  }
  i1156.anyStateTransitions = i1166
  i1156.defaultStateId = i1157[8]
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1171 = data
  i1170.id = i1171[0]
  i1170.name = i1171[1]
  i1170.cycleOffset = i1171[2]
  i1170.cycleOffsetParameter = i1171[3]
  i1170.cycleOffsetParameterActive = !!i1171[4]
  i1170.mirror = !!i1171[5]
  i1170.mirrorParameter = i1171[6]
  i1170.mirrorParameterActive = !!i1171[7]
  i1170.motionId = i1171[8]
  i1170.nameHash = i1171[9]
  i1170.fullPathHash = i1171[10]
  i1170.speed = i1171[11]
  i1170.speedParameter = i1171[12]
  i1170.speedParameterActive = !!i1171[13]
  i1170.tag = i1171[14]
  i1170.tagHash = i1171[15]
  i1170.writeDefaultValues = !!i1171[16]
  var i1173 = i1171[17]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 2) {
  request.r(i1173[i + 0], i1173[i + 1], 2, i1172, '')
  }
  i1170.behaviours = i1172
  var i1175 = i1171[18]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1175[i + 0]) );
  }
  i1170.transitions = i1174
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1181 = data
  i1180.fullPath = i1181[0]
  i1180.canTransitionToSelf = !!i1181[1]
  i1180.duration = i1181[2]
  i1180.exitTime = i1181[3]
  i1180.hasExitTime = !!i1181[4]
  i1180.hasFixedDuration = !!i1181[5]
  i1180.interruptionSource = i1181[6]
  i1180.offset = i1181[7]
  i1180.orderedInterruption = !!i1181[8]
  i1180.destinationStateId = i1181[9]
  i1180.isExit = !!i1181[10]
  i1180.mute = !!i1181[11]
  i1180.solo = !!i1181[12]
  var i1183 = i1181[13]
  var i1182 = []
  for(var i = 0; i < i1183.length; i += 1) {
    i1182.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1183[i + 0]) );
  }
  i1180.conditions = i1182
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1189 = data
  i1188.destinationStateId = i1189[0]
  i1188.isExit = !!i1189[1]
  i1188.mute = !!i1189[2]
  i1188.solo = !!i1189[3]
  var i1191 = i1189[4]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1191[i + 0]) );
  }
  i1188.conditions = i1190
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1195 = data
  i1194.defaultBool = !!i1195[0]
  i1194.defaultFloat = i1195[1]
  i1194.defaultInt = i1195[2]
  i1194.name = i1195[3]
  i1194.nameHash = i1195[4]
  i1194.type = i1195[5]
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1197 = data
  i1196.name = i1197[0]
  i1196.bytes64 = i1197[1]
  i1196.data = i1197[2]
  return i1196
}

Deserializers["UnityEngine.Rendering.VolumeProfile"] = function (request, data, root) {
  var i1198 = root || request.c( 'UnityEngine.Rendering.VolumeProfile' )
  var i1199 = data
  var i1201 = i1199[0]
  var i1200 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.VolumeComponent')))
  for(var i = 0; i < i1201.length; i += 2) {
  request.r(i1201[i + 0], i1201[i + 1], 1, i1200, '')
  }
  i1198.components = i1200
  return i1198
}

Deserializers["UnityEngine.Rendering.Universal.Tonemapping"] = function (request, data, root) {
  var i1204 = root || request.c( 'UnityEngine.Rendering.Universal.Tonemapping' )
  var i1205 = data
  i1204.mode = request.d('UnityEngine.Rendering.Universal.TonemappingModeParameter', i1205[0], i1204.mode)
  i1204.neutralHDRRangeReductionMode = request.d('UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter', i1205[1], i1204.neutralHDRRangeReductionMode)
  i1204.acesPreset = request.d('UnityEngine.Rendering.Universal.HDRACESPresetParameter', i1205[2], i1204.acesPreset)
  i1204.hueShiftAmount = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1205[3], i1204.hueShiftAmount)
  i1204.detectPaperWhite = request.d('UnityEngine.Rendering.BoolParameter', i1205[4], i1204.detectPaperWhite)
  i1204.paperWhite = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1205[5], i1204.paperWhite)
  i1204.detectBrightnessLimits = request.d('UnityEngine.Rendering.BoolParameter', i1205[6], i1204.detectBrightnessLimits)
  i1204.minNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1205[7], i1204.minNits)
  i1204.maxNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1205[8], i1204.maxNits)
  i1204.active = !!i1205[9]
  return i1204
}

Deserializers["UnityEngine.Rendering.Universal.TonemappingModeParameter"] = function (request, data, root) {
  var i1206 = root || request.c( 'UnityEngine.Rendering.Universal.TonemappingModeParameter' )
  var i1207 = data
  i1206.m_Value = i1207[0]
  i1206.m_OverrideState = !!i1207[1]
  return i1206
}

Deserializers["UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter"] = function (request, data, root) {
  var i1208 = root || request.c( 'UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter' )
  var i1209 = data
  i1208.m_Value = i1209[0]
  i1208.m_OverrideState = !!i1209[1]
  return i1208
}

Deserializers["UnityEngine.Rendering.Universal.HDRACESPresetParameter"] = function (request, data, root) {
  var i1210 = root || request.c( 'UnityEngine.Rendering.Universal.HDRACESPresetParameter' )
  var i1211 = data
  i1210.m_Value = i1211[0]
  i1210.m_OverrideState = !!i1211[1]
  return i1210
}

Deserializers["UnityEngine.Rendering.ClampedFloatParameter"] = function (request, data, root) {
  var i1212 = root || request.c( 'UnityEngine.Rendering.ClampedFloatParameter' )
  var i1213 = data
  i1212.m_Value = i1213[0]
  i1212.m_OverrideState = !!i1213[1]
  return i1212
}

Deserializers["UnityEngine.Rendering.BoolParameter"] = function (request, data, root) {
  var i1214 = root || request.c( 'UnityEngine.Rendering.BoolParameter' )
  var i1215 = data
  i1214.m_Value = !!i1215[0]
  i1214.m_OverrideState = !!i1215[1]
  return i1214
}

Deserializers["UnityEngine.Rendering.Universal.Bloom"] = function (request, data, root) {
  var i1216 = root || request.c( 'UnityEngine.Rendering.Universal.Bloom' )
  var i1217 = data
  i1216.skipIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i1217[0], i1216.skipIterations)
  i1216.threshold = request.d('UnityEngine.Rendering.MinFloatParameter', i1217[1], i1216.threshold)
  i1216.intensity = request.d('UnityEngine.Rendering.MinFloatParameter', i1217[2], i1216.intensity)
  i1216.scatter = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1217[3], i1216.scatter)
  i1216.clamp = request.d('UnityEngine.Rendering.MinFloatParameter', i1217[4], i1216.clamp)
  i1216.tint = request.d('UnityEngine.Rendering.ColorParameter', i1217[5], i1216.tint)
  i1216.highQualityFiltering = request.d('UnityEngine.Rendering.BoolParameter', i1217[6], i1216.highQualityFiltering)
  i1216.downscale = request.d('UnityEngine.Rendering.Universal.DownscaleParameter', i1217[7], i1216.downscale)
  i1216.maxIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i1217[8], i1216.maxIterations)
  i1216.dirtTexture = request.d('UnityEngine.Rendering.TextureParameter', i1217[9], i1216.dirtTexture)
  i1216.dirtIntensity = request.d('UnityEngine.Rendering.MinFloatParameter', i1217[10], i1216.dirtIntensity)
  i1216.active = !!i1217[11]
  return i1216
}

Deserializers["UnityEngine.Rendering.ClampedIntParameter"] = function (request, data, root) {
  var i1218 = root || request.c( 'UnityEngine.Rendering.ClampedIntParameter' )
  var i1219 = data
  i1218.m_Value = i1219[0]
  i1218.m_OverrideState = !!i1219[1]
  return i1218
}

Deserializers["UnityEngine.Rendering.MinFloatParameter"] = function (request, data, root) {
  var i1220 = root || request.c( 'UnityEngine.Rendering.MinFloatParameter' )
  var i1221 = data
  i1220.m_Value = i1221[0]
  i1220.m_OverrideState = !!i1221[1]
  return i1220
}

Deserializers["UnityEngine.Rendering.ColorParameter"] = function (request, data, root) {
  var i1222 = root || request.c( 'UnityEngine.Rendering.ColorParameter' )
  var i1223 = data
  i1222.m_Value = new pc.Color(i1223[0], i1223[1], i1223[2], i1223[3])
  i1222.m_OverrideState = !!i1223[4]
  return i1222
}

Deserializers["UnityEngine.Rendering.Universal.DownscaleParameter"] = function (request, data, root) {
  var i1224 = root || request.c( 'UnityEngine.Rendering.Universal.DownscaleParameter' )
  var i1225 = data
  i1224.m_Value = i1225[0]
  i1224.m_OverrideState = !!i1225[1]
  return i1224
}

Deserializers["UnityEngine.Rendering.TextureParameter"] = function (request, data, root) {
  var i1226 = root || request.c( 'UnityEngine.Rendering.TextureParameter' )
  var i1227 = data
  i1226.dimension = i1227[0]
  request.r(i1227[1], i1227[2], 0, i1226, 'm_Value')
  i1226.m_OverrideState = !!i1227[3]
  return i1226
}

Deserializers["UnityEngine.Rendering.Universal.ColorAdjustments"] = function (request, data, root) {
  var i1228 = root || request.c( 'UnityEngine.Rendering.Universal.ColorAdjustments' )
  var i1229 = data
  i1228.postExposure = request.d('UnityEngine.Rendering.FloatParameter', i1229[0], i1228.postExposure)
  i1228.contrast = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1229[1], i1228.contrast)
  i1228.colorFilter = request.d('UnityEngine.Rendering.ColorParameter', i1229[2], i1228.colorFilter)
  i1228.hueShift = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1229[3], i1228.hueShift)
  i1228.saturation = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1229[4], i1228.saturation)
  i1228.active = !!i1229[5]
  return i1228
}

Deserializers["UnityEngine.Rendering.FloatParameter"] = function (request, data, root) {
  var i1230 = root || request.c( 'UnityEngine.Rendering.FloatParameter' )
  var i1231 = data
  i1230.m_Value = i1231[0]
  i1230.m_OverrideState = !!i1231[1]
  return i1230
}

Deserializers["UnityEngine.Rendering.Universal.Vignette"] = function (request, data, root) {
  var i1232 = root || request.c( 'UnityEngine.Rendering.Universal.Vignette' )
  var i1233 = data
  i1232.color = request.d('UnityEngine.Rendering.ColorParameter', i1233[0], i1232.color)
  i1232.center = request.d('UnityEngine.Rendering.Vector2Parameter', i1233[1], i1232.center)
  i1232.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1233[2], i1232.intensity)
  i1232.smoothness = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1233[3], i1232.smoothness)
  i1232.rounded = request.d('UnityEngine.Rendering.BoolParameter', i1233[4], i1232.rounded)
  i1232.active = !!i1233[5]
  return i1232
}

Deserializers["UnityEngine.Rendering.Vector2Parameter"] = function (request, data, root) {
  var i1234 = root || request.c( 'UnityEngine.Rendering.Vector2Parameter' )
  var i1235 = data
  i1234.m_Value = new pc.Vec2( i1235[0], i1235[1] )
  i1234.m_OverrideState = !!i1235[2]
  return i1234
}

Deserializers["CrowdTitan.CharacterSet"] = function (request, data, root) {
  var i1236 = root || request.c( 'CrowdTitan.CharacterSet' )
  var i1237 = data
  var i1239 = i1237[0]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 2) {
  request.r(i1239[i + 0], i1239[i + 1], 2, i1238, '')
  }
  i1236.runFrames = i1238
  i1236.runCycleSeconds = i1237[1]
  i1236.unitHeight = i1237[2]
  request.r(i1237[3], i1237[4], 0, i1236, 'titanPrefab')
  request.r(i1237[5], i1237[6], 0, i1236, 'titanController')
  i1236.titanHeight = i1237[7]
  request.r(i1237[8], i1237[9], 0, i1236, 'bossPrefab')
  request.r(i1237[10], i1237[11], 0, i1236, 'bossController')
  i1236.bossHeight = i1237[12]
  request.r(i1237[13], i1237[14], 0, i1236, 'blue')
  request.r(i1237[15], i1237[16], 0, i1236, 'red')
  request.r(i1237[17], i1237[18], 0, i1236, 'titan')
  request.r(i1237[19], i1237[20], 0, i1236, 'boss')
  request.r(i1237[21], i1237[22], 0, i1236, 'titanGold')
  request.r(i1237[23], i1237[24], 0, i1236, 'font')
  return i1236
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1242 = root || request.c( 'TMPro.TMP_Settings' )
  var i1243 = data
  i1242.assetVersion = i1243[0]
  i1242.m_TextWrappingMode = i1243[1]
  i1242.m_enableKerning = !!i1243[2]
  var i1245 = i1243[3]
  var i1244 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1245.length; i += 1) {
    i1244.add(i1245[i + 0]);
  }
  i1242.m_ActiveFontFeatures = i1244
  i1242.m_enableExtraPadding = !!i1243[4]
  i1242.m_enableTintAllSprites = !!i1243[5]
  i1242.m_enableParseEscapeCharacters = !!i1243[6]
  i1242.m_EnableRaycastTarget = !!i1243[7]
  i1242.m_GetFontFeaturesAtRuntime = !!i1243[8]
  i1242.m_missingGlyphCharacter = i1243[9]
  i1242.m_ClearDynamicDataOnBuild = !!i1243[10]
  i1242.m_warningsDisabled = !!i1243[11]
  request.r(i1243[12], i1243[13], 0, i1242, 'm_defaultFontAsset')
  i1242.m_defaultFontAssetPath = i1243[14]
  i1242.m_defaultFontSize = i1243[15]
  i1242.m_defaultAutoSizeMinRatio = i1243[16]
  i1242.m_defaultAutoSizeMaxRatio = i1243[17]
  i1242.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1243[18], i1243[19] )
  i1242.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1243[20], i1243[21] )
  i1242.m_autoSizeTextContainer = !!i1243[22]
  i1242.m_IsTextObjectScaleStatic = !!i1243[23]
  var i1247 = i1243[24]
  var i1246 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1247.length; i += 2) {
  request.r(i1247[i + 0], i1247[i + 1], 1, i1246, '')
  }
  i1242.m_fallbackFontAssets = i1246
  i1242.m_matchMaterialPreset = !!i1243[25]
  i1242.m_HideSubTextObjects = !!i1243[26]
  request.r(i1243[27], i1243[28], 0, i1242, 'm_defaultSpriteAsset')
  i1242.m_defaultSpriteAssetPath = i1243[29]
  i1242.m_enableEmojiSupport = !!i1243[30]
  i1242.m_MissingCharacterSpriteUnicode = i1243[31]
  var i1249 = i1243[32]
  var i1248 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1249.length; i += 2) {
  request.r(i1249[i + 0], i1249[i + 1], 1, i1248, '')
  }
  i1242.m_EmojiFallbackTextAssets = i1248
  i1242.m_defaultColorGradientPresetsPath = i1243[33]
  request.r(i1243[34], i1243[35], 0, i1242, 'm_defaultStyleSheet')
  i1242.m_StyleSheetsResourcePath = i1243[36]
  request.r(i1243[37], i1243[38], 0, i1242, 'm_leadingCharacters')
  request.r(i1243[39], i1243[40], 0, i1242, 'm_followingCharacters')
  i1242.m_UseModernHangulLineBreakingRules = !!i1243[41]
  return i1242
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1256 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1257 = data
  i1256.normalStyle = i1257[0]
  i1256.normalSpacingOffset = i1257[1]
  i1256.boldStyle = i1257[2]
  i1256.boldSpacing = i1257[3]
  i1256.italicStyle = i1257[4]
  i1256.tabSize = i1257[5]
  request.r(i1257[6], i1257[7], 0, i1256, 'atlas')
  i1256.m_SourceFontFileGUID = i1257[8]
  i1256.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1257[9], i1256.m_CreationSettings)
  request.r(i1257[10], i1257[11], 0, i1256, 'm_SourceFontFile')
  i1256.m_SourceFontFilePath = i1257[12]
  i1256.m_AtlasPopulationMode = i1257[13]
  i1256.InternalDynamicOS = !!i1257[14]
  var i1259 = i1257[15]
  var i1258 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.add(request.d('UnityEngine.TextCore.Glyph', i1259[i + 0]));
  }
  i1256.m_GlyphTable = i1258
  var i1261 = i1257[16]
  var i1260 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.add(request.d('TMPro.TMP_Character', i1261[i + 0]));
  }
  i1256.m_CharacterTable = i1260
  var i1263 = i1257[17]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 2) {
  request.r(i1263[i + 0], i1263[i + 1], 2, i1262, '')
  }
  i1256.m_AtlasTextures = i1262
  i1256.m_AtlasTextureIndex = i1257[18]
  i1256.m_IsMultiAtlasTexturesEnabled = !!i1257[19]
  i1256.m_GetFontFeatures = !!i1257[20]
  i1256.m_ClearDynamicDataOnBuild = !!i1257[21]
  i1256.m_AtlasWidth = i1257[22]
  i1256.m_AtlasHeight = i1257[23]
  i1256.m_AtlasPadding = i1257[24]
  i1256.m_AtlasRenderMode = i1257[25]
  var i1265 = i1257[26]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.add(request.d('UnityEngine.TextCore.GlyphRect', i1265[i + 0]));
  }
  i1256.m_UsedGlyphRects = i1264
  var i1267 = i1257[27]
  var i1266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.add(request.d('UnityEngine.TextCore.GlyphRect', i1267[i + 0]));
  }
  i1256.m_FreeGlyphRects = i1266
  i1256.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1257[28], i1256.m_FontFeatureTable)
  i1256.m_ShouldReimportFontFeatures = !!i1257[29]
  var i1269 = i1257[30]
  var i1268 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1269.length; i += 2) {
  request.r(i1269[i + 0], i1269[i + 1], 1, i1268, '')
  }
  i1256.m_FallbackFontAssetTable = i1268
  var i1271 = i1257[31]
  var i1270 = []
  for(var i = 0; i < i1271.length; i += 1) {
    i1270.push( request.d('TMPro.TMP_FontWeightPair', i1271[i + 0]) );
  }
  i1256.m_FontWeightTable = i1270
  var i1273 = i1257[32]
  var i1272 = []
  for(var i = 0; i < i1273.length; i += 1) {
    i1272.push( request.d('TMPro.TMP_FontWeightPair', i1273[i + 0]) );
  }
  i1256.fontWeights = i1272
  i1256.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1257[33], i1256.m_fontInfo)
  var i1275 = i1257[34]
  var i1274 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.add(request.d('TMPro.TMP_Glyph', i1275[i + 0]));
  }
  i1256.m_glyphInfoList = i1274
  i1256.m_KerningTable = request.d('TMPro.KerningTable', i1257[35], i1256.m_KerningTable)
  var i1277 = i1257[36]
  var i1276 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1277.length; i += 2) {
  request.r(i1277[i + 0], i1277[i + 1], 1, i1276, '')
  }
  i1256.fallbackFontAssets = i1276
  i1256.m_Version = i1257[37]
  i1256.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1257[38], i1256.m_FaceInfo)
  request.r(i1257[39], i1257[40], 0, i1256, 'm_Material')
  return i1256
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1278 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1279 = data
  i1278.sourceFontFileName = i1279[0]
  i1278.sourceFontFileGUID = i1279[1]
  i1278.faceIndex = i1279[2]
  i1278.pointSizeSamplingMode = i1279[3]
  i1278.pointSize = i1279[4]
  i1278.padding = i1279[5]
  i1278.paddingMode = i1279[6]
  i1278.packingMode = i1279[7]
  i1278.atlasWidth = i1279[8]
  i1278.atlasHeight = i1279[9]
  i1278.characterSetSelectionMode = i1279[10]
  i1278.characterSequence = i1279[11]
  i1278.referencedFontAssetGUID = i1279[12]
  i1278.referencedTextAssetGUID = i1279[13]
  i1278.fontStyle = i1279[14]
  i1278.fontStyleModifier = i1279[15]
  i1278.renderMode = i1279[16]
  i1278.includeFontFeatures = !!i1279[17]
  return i1278
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1282 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1283 = data
  i1282.m_Index = i1283[0]
  i1282.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1283[1], i1282.m_Metrics)
  i1282.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1283[2], i1282.m_GlyphRect)
  i1282.m_Scale = i1283[3]
  i1282.m_AtlasIndex = i1283[4]
  i1282.m_ClassDefinitionType = i1283[5]
  return i1282
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1284 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1285 = data
  i1284.m_Width = i1285[0]
  i1284.m_Height = i1285[1]
  i1284.m_HorizontalBearingX = i1285[2]
  i1284.m_HorizontalBearingY = i1285[3]
  i1284.m_HorizontalAdvance = i1285[4]
  return i1284
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1286 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1287 = data
  i1286.m_X = i1287[0]
  i1286.m_Y = i1287[1]
  i1286.m_Width = i1287[2]
  i1286.m_Height = i1287[3]
  return i1286
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1290 = root || request.c( 'TMPro.TMP_Character' )
  var i1291 = data
  i1290.m_ElementType = i1291[0]
  i1290.m_Unicode = i1291[1]
  i1290.m_GlyphIndex = i1291[2]
  i1290.m_Scale = i1291[3]
  return i1290
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1296 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1297 = data
  var i1299 = i1297[0]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.add(request.d('TMPro.MultipleSubstitutionRecord', i1299[i + 0]));
  }
  i1296.m_MultipleSubstitutionRecords = i1298
  var i1301 = i1297[1]
  var i1300 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.add(request.d('TMPro.LigatureSubstitutionRecord', i1301[i + 0]));
  }
  i1296.m_LigatureSubstitutionRecords = i1300
  var i1303 = i1297[2]
  var i1302 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1303[i + 0]));
  }
  i1296.m_GlyphPairAdjustmentRecords = i1302
  var i1305 = i1297[3]
  var i1304 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1305[i + 0]));
  }
  i1296.m_MarkToBaseAdjustmentRecords = i1304
  var i1307 = i1297[4]
  var i1306 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1307[i + 0]));
  }
  i1296.m_MarkToMarkAdjustmentRecords = i1306
  return i1296
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1310 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1311 = data
  i1310.m_TargetGlyphID = i1311[0]
  i1310.m_SubstituteGlyphIDs = i1311[1]
  return i1310
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1315 = data
  i1314.m_ComponentGlyphIDs = i1315[0]
  i1314.m_LigatureGlyphID = i1315[1]
  return i1314
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1318 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1319 = data
  i1318.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1319[0], i1318.m_FirstAdjustmentRecord)
  i1318.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1319[1], i1318.m_SecondAdjustmentRecord)
  i1318.m_FeatureLookupFlags = i1319[2]
  return i1318
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1321 = data
  i1320.m_GlyphIndex = i1321[0]
  i1320.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1321[1], i1320.m_GlyphValueRecord)
  return i1320
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1322 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1323 = data
  i1322.m_XPlacement = i1323[0]
  i1322.m_YPlacement = i1323[1]
  i1322.m_XAdvance = i1323[2]
  i1322.m_YAdvance = i1323[3]
  return i1322
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1326 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1327 = data
  i1326.m_BaseGlyphID = i1327[0]
  i1326.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1327[1], i1326.m_BaseGlyphAnchorPoint)
  i1326.m_MarkGlyphID = i1327[2]
  i1326.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1327[3], i1326.m_MarkPositionAdjustment)
  return i1326
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1330 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1331 = data
  i1330.m_BaseMarkGlyphID = i1331[0]
  i1330.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1331[1], i1330.m_BaseMarkGlyphAnchorPoint)
  i1330.m_CombiningMarkGlyphID = i1331[2]
  i1330.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1331[3], i1330.m_CombiningMarkPositionAdjustment)
  return i1330
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1334 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1335 = data
  request.r(i1335[0], i1335[1], 0, i1334, 'regularTypeface')
  request.r(i1335[2], i1335[3], 0, i1334, 'italicTypeface')
  return i1334
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1336 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1337 = data
  i1336.Name = i1337[0]
  i1336.PointSize = i1337[1]
  i1336.Scale = i1337[2]
  i1336.CharacterCount = i1337[3]
  i1336.LineHeight = i1337[4]
  i1336.Baseline = i1337[5]
  i1336.Ascender = i1337[6]
  i1336.CapHeight = i1337[7]
  i1336.Descender = i1337[8]
  i1336.CenterLine = i1337[9]
  i1336.SuperscriptOffset = i1337[10]
  i1336.SubscriptOffset = i1337[11]
  i1336.SubSize = i1337[12]
  i1336.Underline = i1337[13]
  i1336.UnderlineThickness = i1337[14]
  i1336.strikethrough = i1337[15]
  i1336.strikethroughThickness = i1337[16]
  i1336.TabWidth = i1337[17]
  i1336.Padding = i1337[18]
  i1336.AtlasWidth = i1337[19]
  i1336.AtlasHeight = i1337[20]
  return i1336
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1340 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1341 = data
  i1340.id = i1341[0]
  i1340.x = i1341[1]
  i1340.y = i1341[2]
  i1340.width = i1341[3]
  i1340.height = i1341[4]
  i1340.xOffset = i1341[5]
  i1340.yOffset = i1341[6]
  i1340.xAdvance = i1341[7]
  i1340.scale = i1341[8]
  return i1340
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1342 = root || request.c( 'TMPro.KerningTable' )
  var i1343 = data
  var i1345 = i1343[0]
  var i1344 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.add(request.d('TMPro.KerningPair', i1345[i + 0]));
  }
  i1342.kerningPairs = i1344
  return i1342
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1348 = root || request.c( 'TMPro.KerningPair' )
  var i1349 = data
  i1348.xOffset = i1349[0]
  i1348.m_FirstGlyph = i1349[1]
  i1348.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1349[2], i1348.m_FirstGlyphAdjustments)
  i1348.m_SecondGlyph = i1349[3]
  i1348.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1349[4], i1348.m_SecondGlyphAdjustments)
  i1348.m_IgnoreSpacingAdjustments = !!i1349[5]
  return i1348
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1351 = data
  i1350.m_FaceIndex = i1351[0]
  i1350.m_FamilyName = i1351[1]
  i1350.m_StyleName = i1351[2]
  i1350.m_PointSize = i1351[3]
  i1350.m_Scale = i1351[4]
  i1350.m_UnitsPerEM = i1351[5]
  i1350.m_LineHeight = i1351[6]
  i1350.m_AscentLine = i1351[7]
  i1350.m_CapLine = i1351[8]
  i1350.m_MeanLine = i1351[9]
  i1350.m_Baseline = i1351[10]
  i1350.m_DescentLine = i1351[11]
  i1350.m_SuperscriptOffset = i1351[12]
  i1350.m_SuperscriptSize = i1351[13]
  i1350.m_SubscriptOffset = i1351[14]
  i1350.m_SubscriptSize = i1351[15]
  i1350.m_UnderlineOffset = i1351[16]
  i1350.m_UnderlineThickness = i1351[17]
  i1350.m_StrikethroughOffset = i1351[18]
  i1350.m_StrikethroughThickness = i1351[19]
  i1350.m_TabWidth = i1351[20]
  return i1350
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1352 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1353 = data
  request.r(i1353[0], i1353[1], 0, i1352, 'spriteSheet')
  var i1355 = i1353[2]
  var i1354 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.add(request.d('TMPro.TMP_Sprite', i1355[i + 0]));
  }
  i1352.spriteInfoList = i1354
  var i1357 = i1353[3]
  var i1356 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1357.length; i += 2) {
  request.r(i1357[i + 0], i1357[i + 1], 1, i1356, '')
  }
  i1352.fallbackSpriteAssets = i1356
  var i1359 = i1353[4]
  var i1358 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.add(request.d('TMPro.TMP_SpriteCharacter', i1359[i + 0]));
  }
  i1352.m_SpriteCharacterTable = i1358
  var i1361 = i1353[5]
  var i1360 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.add(request.d('TMPro.TMP_SpriteGlyph', i1361[i + 0]));
  }
  i1352.m_GlyphTable = i1360
  i1352.m_Version = i1353[6]
  i1352.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1353[7], i1352.m_FaceInfo)
  request.r(i1353[8], i1353[9], 0, i1352, 'm_Material')
  return i1352
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1364 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1365 = data
  i1364.name = i1365[0]
  i1364.hashCode = i1365[1]
  i1364.unicode = i1365[2]
  i1364.pivot = new pc.Vec2( i1365[3], i1365[4] )
  request.r(i1365[5], i1365[6], 0, i1364, 'sprite')
  i1364.id = i1365[7]
  i1364.x = i1365[8]
  i1364.y = i1365[9]
  i1364.width = i1365[10]
  i1364.height = i1365[11]
  i1364.xOffset = i1365[12]
  i1364.yOffset = i1365[13]
  i1364.xAdvance = i1365[14]
  i1364.scale = i1365[15]
  return i1364
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1370 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1371 = data
  i1370.m_Name = i1371[0]
  i1370.m_ElementType = i1371[1]
  i1370.m_Unicode = i1371[2]
  i1370.m_GlyphIndex = i1371[3]
  i1370.m_Scale = i1371[4]
  return i1370
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1374 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1375 = data
  request.r(i1375[0], i1375[1], 0, i1374, 'sprite')
  i1374.m_Index = i1375[2]
  i1374.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1375[3], i1374.m_Metrics)
  i1374.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1375[4], i1374.m_GlyphRect)
  i1374.m_Scale = i1375[5]
  i1374.m_AtlasIndex = i1375[6]
  i1374.m_ClassDefinitionType = i1375[7]
  return i1374
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1376 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1377 = data
  var i1379 = i1377[0]
  var i1378 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.add(request.d('TMPro.TMP_Style', i1379[i + 0]));
  }
  i1376.m_StyleList = i1378
  return i1376
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1382 = root || request.c( 'TMPro.TMP_Style' )
  var i1383 = data
  i1382.m_Name = i1383[0]
  i1382.m_HashCode = i1383[1]
  i1382.m_OpeningDefinition = i1383[2]
  i1382.m_ClosingDefinition = i1383[3]
  i1382.m_OpeningTagArray = i1383[4]
  i1382.m_ClosingTagArray = i1383[5]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1385 = data
  var i1387 = i1385[0]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1387[i + 0]) );
  }
  i1384.files = i1386
  i1384.componentToPrefabIds = i1385[1]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1391 = data
  i1390.path = i1391[0]
  request.r(i1391[1], i1391[2], 0, i1390, 'unityObject')
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1393 = data
  var i1395 = i1393[0]
  var i1394 = []
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1395[i + 0]) );
  }
  i1392.scriptsExecutionOrder = i1394
  var i1397 = i1393[1]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1397[i + 0]) );
  }
  i1392.sortingLayers = i1396
  var i1399 = i1393[2]
  var i1398 = []
  for(var i = 0; i < i1399.length; i += 1) {
    i1398.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1399[i + 0]) );
  }
  i1392.cullingLayers = i1398
  i1392.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1393[3], i1392.timeSettings)
  i1392.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1393[4], i1392.physicsSettings)
  i1392.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1393[5], i1392.physics2DSettings)
  i1392.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1393[6], i1392.qualitySettings)
  i1392.enableRealtimeShadows = !!i1393[7]
  i1392.enableAutoInstancing = !!i1393[8]
  i1392.enableStaticBatching = !!i1393[9]
  i1392.enableDynamicBatching = !!i1393[10]
  i1392.usePreservativeDynamicBatching = !!i1393[11]
  i1392.lightmapEncodingQuality = i1393[12]
  i1392.desiredColorSpace = i1393[13]
  var i1401 = i1393[14]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( i1401[i + 0] );
  }
  i1392.allTags = i1400
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1405 = data
  i1404.name = i1405[0]
  i1404.value = i1405[1]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1409 = data
  i1408.id = i1409[0]
  i1408.name = i1409[1]
  i1408.value = i1409[2]
  return i1408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1413 = data
  i1412.id = i1413[0]
  i1412.name = i1413[1]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1415 = data
  i1414.fixedDeltaTime = i1415[0]
  i1414.maximumDeltaTime = i1415[1]
  i1414.timeScale = i1415[2]
  i1414.maximumParticleTimestep = i1415[3]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1417 = data
  i1416.gravity = new pc.Vec3( i1417[0], i1417[1], i1417[2] )
  i1416.defaultSolverIterations = i1417[3]
  i1416.bounceThreshold = i1417[4]
  i1416.autoSyncTransforms = !!i1417[5]
  i1416.autoSimulation = !!i1417[6]
  var i1419 = i1417[7]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1419[i + 0]) );
  }
  i1416.collisionMatrix = i1418
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1423 = data
  i1422.enabled = !!i1423[0]
  i1422.layerId = i1423[1]
  i1422.otherLayerId = i1423[2]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1425 = data
  request.r(i1425[0], i1425[1], 0, i1424, 'material')
  i1424.gravity = new pc.Vec2( i1425[2], i1425[3] )
  i1424.positionIterations = i1425[4]
  i1424.velocityIterations = i1425[5]
  i1424.velocityThreshold = i1425[6]
  i1424.maxLinearCorrection = i1425[7]
  i1424.maxAngularCorrection = i1425[8]
  i1424.maxTranslationSpeed = i1425[9]
  i1424.maxRotationSpeed = i1425[10]
  i1424.baumgarteScale = i1425[11]
  i1424.baumgarteTOIScale = i1425[12]
  i1424.timeToSleep = i1425[13]
  i1424.linearSleepTolerance = i1425[14]
  i1424.angularSleepTolerance = i1425[15]
  i1424.defaultContactOffset = i1425[16]
  i1424.autoSimulation = !!i1425[17]
  i1424.queriesHitTriggers = !!i1425[18]
  i1424.queriesStartInColliders = !!i1425[19]
  i1424.callbacksOnDisable = !!i1425[20]
  i1424.reuseCollisionCallbacks = !!i1425[21]
  i1424.autoSyncTransforms = !!i1425[22]
  var i1427 = i1425[23]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1427[i + 0]) );
  }
  i1424.collisionMatrix = i1426
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1431 = data
  i1430.enabled = !!i1431[0]
  i1430.layerId = i1431[1]
  i1430.otherLayerId = i1431[2]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1433 = data
  var i1435 = i1433[0]
  var i1434 = []
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1435[i + 0]) );
  }
  i1432.qualityLevels = i1434
  var i1437 = i1433[1]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( i1437[i + 0] );
  }
  i1432.names = i1436
  i1432.shadows = i1433[2]
  i1432.anisotropicFiltering = i1433[3]
  i1432.antiAliasing = i1433[4]
  i1432.lodBias = i1433[5]
  i1432.shadowCascades = i1433[6]
  i1432.shadowDistance = i1433[7]
  i1432.shadowmaskMode = i1433[8]
  i1432.shadowProjection = i1433[9]
  i1432.shadowResolution = i1433[10]
  i1432.softParticles = !!i1433[11]
  i1432.softVegetation = !!i1433[12]
  i1432.activeColorSpace = i1433[13]
  i1432.desiredColorSpace = i1433[14]
  i1432.masterTextureLimit = i1433[15]
  i1432.maxQueuedFrames = i1433[16]
  i1432.particleRaycastBudget = i1433[17]
  i1432.pixelLightCount = i1433[18]
  i1432.realtimeReflectionProbes = !!i1433[19]
  i1432.shadowCascade2Split = i1433[20]
  i1432.shadowCascade4Split = new pc.Vec3( i1433[21], i1433[22], i1433[23] )
  i1432.streamingMipmapsActive = !!i1433[24]
  i1432.vSyncCount = i1433[25]
  i1432.asyncUploadBufferSize = i1433[26]
  i1432.asyncUploadTimeSlice = i1433[27]
  i1432.billboardsFaceCameraPosition = !!i1433[28]
  i1432.shadowNearPlaneOffset = i1433[29]
  i1432.streamingMipmapsMemoryBudget = i1433[30]
  i1432.maximumLODLevel = i1433[31]
  i1432.streamingMipmapsAddAllCameras = !!i1433[32]
  i1432.streamingMipmapsMaxLevelReduction = i1433[33]
  i1432.streamingMipmapsRenderersPerFrame = i1433[34]
  i1432.resolutionScalingFixedDPIFactor = i1433[35]
  i1432.streamingMipmapsMaxFileIORequests = i1433[36]
  i1432.currentQualityLevel = i1433[37]
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1441 = data
  i1440.name = i1441[0]
  var i1443 = i1441[1]
  var i1442 = []
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1443[i + 0]) );
  }
  i1440.tos = i1442
  var i1445 = i1441[2]
  var i1444 = []
  for(var i = 0; i < i1445.length; i += 1) {
    i1444.push( i1445[i + 0] );
  }
  i1440.constant = i1444
  i1440.isValid = !!i1441[3]
  i1440.isHuman = !!i1441[4]
  i1440.hasRootMotion = !!i1441[5]
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1449 = data
  i1448.hash = i1449[0]
  i1448.path = i1449[1]
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1453 = data
  i1452.weight = i1453[0]
  i1452.vertices = i1453[1]
  i1452.normals = i1453[2]
  i1452.tangents = i1453[3]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings' )
  var i1455 = data
  i1454.Event = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1455[0], i1454.Event)
  i1454.filterSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings', i1455[1], i1454.filterSettings)
  i1454.overrideMaterialId = i1455[2]
  i1454.overrideMaterialPassIndex = i1455[3]
  i1454.overrideShaderId = i1455[4]
  i1454.overrideShaderPassIndex = i1455[5]
  i1454.overrideMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1455[6], i1454.overrideMode)
  i1454.overrideDepthState = !!i1455[7]
  i1454.depthCompareFunction = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1455[8], i1454.depthCompareFunction)
  i1454.enableWrite = !!i1455[9]
  i1454.stencilSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.StencilStateData', i1455[10], i1454.stencilSettings)
  i1454.cameraSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings', i1455[11], i1454.cameraSettings)
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1459 = data
  i1458.time = i1459[0]
  request.r(i1459[1], i1459[2], 0, i1458, 'value')
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1463 = data
  i1462.mode = i1463[0]
  i1462.parameter = i1463[1]
  i1462.threshold = i1463[2]
  return i1462
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1464 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1465 = data
  i1464.m_XCoordinate = i1465[0]
  i1464.m_YCoordinate = i1465[1]
  return i1464
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1466 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1467 = data
  i1466.m_XPositionAdjustment = i1467[0]
  i1466.m_YPositionAdjustment = i1467[1]
  return i1466
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1468 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1469 = data
  i1468.xPlacement = i1469[0]
  i1468.yPlacement = i1469[1]
  i1468.xAdvance = i1469[2]
  i1468.yAdvance = i1469[3]
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.EnumDescription"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.EnumDescription' )
  var i1471 = data
  i1470.Value = i1471[0]
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings' )
  var i1473 = data
  i1472.RenderQueueType = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1473[0], i1472.RenderQueueType)
  i1472.LayerMask = i1473[1]
  var i1475 = i1473[2]
  var i1474 = []
  for(var i = 0; i < i1475.length; i += 1) {
    i1474.push( i1475[i + 0] );
  }
  i1472.PassNames = i1474
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.StencilStateData"] = function (request, data, root) {
  var i1476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.StencilStateData' )
  var i1477 = data
  i1476.overrideStencilState = !!i1477[0]
  i1476.stencilReference = i1477[1]
  i1476.stencilCompareFunctionValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1477[2], i1476.stencilCompareFunctionValue)
  i1476.passOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1477[3], i1476.passOperationValue)
  i1476.failOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1477[4], i1476.failOperationValue)
  i1476.zFailOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1477[5], i1476.zFailOperationValue)
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings' )
  var i1479 = data
  i1478.overrideCamera = !!i1479[0]
  i1478.restoreCamera = !!i1479[1]
  i1478.offset = new pc.Vec4( i1479[2], i1479[3], i1479[4], i1479[5] )
  i1478.cameraFieldOfView = i1479[6]
  return i1478
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset":{"AdditionalLightsRenderingMode":0,"LightRenderingMode":1,"MainLightRenderingModeValue":2,"SupportsMainLightShadows":3,"MixedLightingSupported":4,"MainLightShadowmapResolutionValue":5,"SupportsSoftShadows":6,"SoftShadowQualityValue":7,"ShadowDistance":8,"ShadowCascadeCount":9,"Cascade2Split":10,"Cascade3Split":11,"Cascade4Split":13,"CascadeBorder":16,"ShadowDepthBias":17,"ShadowNormalBias":18,"RequireDepthTexture":19,"RequireOpaqueTexture":20,"scriptableRendererData":21},"Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode":{"Disabled":0,"PerVertex":1,"PerPixel":2},"Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData":{"opaqueLayerMask":0,"transparentLayerMask":1,"RenderObjectsFeatures":2,"name":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects":{"settings":0,"name":1,"typeName":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings":{"Event":0,"filterSettings":1,"overrideMaterialId":2,"overrideMaterialPassIndex":3,"overrideShaderId":4,"overrideShaderPassIndex":5,"overrideMode":6,"overrideDepthState":7,"depthCompareFunction":8,"enableWrite":9,"stencilSettings":10,"cameraSettings":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Assets.EnumDescription":{"Value":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings":{"RenderQueueType":0,"LayerMask":1,"PassNames":2},"Luna.Unity.DTO.UnityEngine.Assets.StencilStateData":{"overrideStencilState":0,"stencilReference":1,"stencilCompareFunctionValue":2,"passOperationValue":3,"failOperationValue":4,"zFailOperationValue":5},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings":{"overrideCamera":0,"restoreCamera":1,"offset":2,"cameraFieldOfView":6}}

Deserializers.requiredComponents = {"83":[84],"85":[84],"86":[84],"87":[84],"88":[84],"89":[84],"90":[3],"91":[8],"92":[93],"94":[93],"95":[93],"96":[93],"97":[93],"98":[93],"99":[100],"101":[100],"102":[100],"103":[100],"104":[100],"105":[100],"106":[100],"107":[100],"108":[100],"109":[100],"110":[100],"111":[100],"112":[100],"113":[8],"114":[115],"116":[117],"118":[117],"19":[18],"48":[18],"119":[8],"11":[8],"120":[12],"121":[18],"122":[24,18],"123":[115],"124":[24,18],"125":[18],"126":[18],"127":[115,18],"128":[18,24],"129":[18],"130":[18],"22":[19],"25":[24,18],"131":[18],"21":[19],"28":[18],"132":[18],"56":[18],"133":[18],"33":[18],"134":[18],"27":[18],"37":[18],"135":[18],"136":[24,18],"137":[18],"32":[18],"36":[18],"138":[18],"31":[24,18],"41":[18],"139":[140],"141":[140],"142":[140],"143":[140],"144":[8],"145":[8]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.Animator","UnityEngine.Avatar","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","UnityEngine.Rendering.Universal.UniversalAdditionalCameraData","UnityEngine.Light","UnityEngine.Rendering.Volume","UnityEngine.Rendering.VolumeProfile","CrowdTitan.CrowdTitanGame","CrowdTitan.CharacterSet","UnityEngine.Cubemap","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.Rendering.UI.DebugUIHandlerCanvas","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.ContentSizeFitter","UnityEngine.Rendering.UI.DebugUIHandlerContainer","UnityEngine.Rendering.UI.DebugUIHandlerPanel","UnityEngine.UI.Text","UnityEngine.UI.ScrollRect","UnityEngine.UI.LayoutElement","UnityEngine.UI.Button","UnityEngine.Font","UnityEngine.UI.Scrollbar","UnityEngine.UI.Mask","UnityEngine.EventSystems.EventTrigger","UnityEngine.Rendering.UI.DebugUIHandlerValue","UnityEngine.Rendering.UI.DebugUIHandlerToggle","UnityEngine.UI.Toggle","UnityEngine.Rendering.UI.DebugUIHandlerIntField","UnityEngine.Rendering.UI.DebugUIHandlerUIntField","UnityEngine.Rendering.UI.DebugUIHandlerFloatField","UnityEngine.Rendering.UI.DebugUIHandlerEnumField","UnityEngine.Rendering.UI.DebugUIHandlerButton","UnityEngine.Rendering.UI.DebugUIHandlerFoldout","UnityEngine.Rendering.UI.UIFoldout","UnityEngine.GameObject","UnityEngine.Rendering.UI.DebugUIHandlerColor","UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField","UnityEngine.Rendering.UI.DebugUIHandlerVector2","UnityEngine.Rendering.UI.DebugUIHandlerVector3","UnityEngine.Rendering.UI.DebugUIHandlerVector4","UnityEngine.Rendering.UI.DebugUIHandlerVBox","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.Rendering.UI.DebugUIHandlerHBox","UnityEngine.Rendering.UI.DebugUIHandlerGroup","UnityEngine.Rendering.UI.DebugUIHandlerBitField","UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle","UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory","UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory","UnityEngine.Rendering.UI.DebugUIHandlerRow","UnityEngine.Rendering.UI.DebugUIHandlerMessageBox","UnityEngine.Rendering.UI.DebugUIHandlerProgressBar","UnityEngine.Rendering.UI.DebugUIHandlerValueTuple","UnityEngine.Rendering.UI.DebugUIHandlerObject","UnityEngine.Rendering.UI.DebugUIHandlerObjectList","UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField","UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField","UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas","UnityEngine.Rendering.Universal.Tonemapping","UnityEngine.Rendering.Universal.Bloom","UnityEngine.Rendering.Universal.ColorAdjustments","UnityEngine.Rendering.Universal.Vignette","UnityEditor.Animations.AnimatorController","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioClip","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Rendering.Universal.PixelPerfectCamera","UnityEngine.Rendering.Universal.UniversalAdditionalLightData","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Slider","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.85f2";

Deserializers.productName = "CrowdTitan";

Deserializers.lunaInitializationTime = "12/03/2026 21:31:55";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "0";

Deserializers.projectId = "411c8cac908f93f4fb3d6abbd6779c88";

Deserializers.packagesInfo = "com.unity.render-pipelines.universal: 17.0.4\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1654";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4510";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, particle-system, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.Unity-Technologies.com.unity.template.urp-blank";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "c45c3668-423a-4861-9a16-c6acd40b3f0f";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["Unity","Burst","BurstCompiler","ResetStaticsOnLoad"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","Pipeline","Console","ConsoleLogCapture","RuntimeBootstrap"],["Unity","Pipeline","RuntimePipelineBootstrap","RuntimeBootstrap"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

