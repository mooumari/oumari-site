var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2034 = root || request.c( 'UnityEngine.JointSpring' )
  var i2035 = data
  i2034.spring = i2035[0]
  i2034.damper = i2035[1]
  i2034.targetPosition = i2035[2]
  return i2034
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2036 = root || request.c( 'UnityEngine.JointMotor' )
  var i2037 = data
  i2036.m_TargetVelocity = i2037[0]
  i2036.m_Force = i2037[1]
  i2036.m_FreeSpin = i2037[2]
  return i2036
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2038 = root || request.c( 'UnityEngine.JointLimits' )
  var i2039 = data
  i2038.m_Min = i2039[0]
  i2038.m_Max = i2039[1]
  i2038.m_Bounciness = i2039[2]
  i2038.m_BounceMinVelocity = i2039[3]
  i2038.m_ContactDistance = i2039[4]
  i2038.minBounce = i2039[5]
  i2038.maxBounce = i2039[6]
  return i2038
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2040 = root || request.c( 'UnityEngine.JointDrive' )
  var i2041 = data
  i2040.m_PositionSpring = i2041[0]
  i2040.m_PositionDamper = i2041[1]
  i2040.m_MaximumForce = i2041[2]
  i2040.m_UseAcceleration = i2041[3]
  return i2040
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2042 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2043 = data
  i2042.m_Spring = i2043[0]
  i2042.m_Damper = i2043[1]
  return i2042
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2044 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2045 = data
  i2044.m_Limit = i2045[0]
  i2044.m_Bounciness = i2045[1]
  i2044.m_ContactDistance = i2045[2]
  return i2044
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2046 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2047 = data
  i2046.m_ExtremumSlip = i2047[0]
  i2046.m_ExtremumValue = i2047[1]
  i2046.m_AsymptoteSlip = i2047[2]
  i2046.m_AsymptoteValue = i2047[3]
  i2046.m_Stiffness = i2047[4]
  return i2046
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2048 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2049 = data
  i2048.m_LowerAngle = i2049[0]
  i2048.m_UpperAngle = i2049[1]
  return i2048
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2050 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2051 = data
  i2050.m_MotorSpeed = i2051[0]
  i2050.m_MaximumMotorTorque = i2051[1]
  return i2050
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2052 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2053 = data
  i2052.m_DampingRatio = i2053[0]
  i2052.m_Frequency = i2053[1]
  i2052.m_Angle = i2053[2]
  return i2052
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2054 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2055 = data
  i2054.m_LowerTranslation = i2055[0]
  i2054.m_UpperTranslation = i2055[1]
  return i2054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2056 = root || new pc.UnityMaterial()
  var i2057 = data
  i2056.name = i2057[0]
  request.r(i2057[1], i2057[2], 0, i2056, 'shader')
  i2056.renderQueue = i2057[3]
  i2056.enableInstancing = !!i2057[4]
  var i2059 = i2057[5]
  var i2058 = []
  for(var i = 0; i < i2059.length; i += 1) {
    i2058.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2059[i + 0]) );
  }
  i2056.floatParameters = i2058
  var i2061 = i2057[6]
  var i2060 = []
  for(var i = 0; i < i2061.length; i += 1) {
    i2060.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2061[i + 0]) );
  }
  i2056.colorParameters = i2060
  var i2063 = i2057[7]
  var i2062 = []
  for(var i = 0; i < i2063.length; i += 1) {
    i2062.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2063[i + 0]) );
  }
  i2056.vectorParameters = i2062
  var i2065 = i2057[8]
  var i2064 = []
  for(var i = 0; i < i2065.length; i += 1) {
    i2064.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2065[i + 0]) );
  }
  i2056.textureParameters = i2064
  var i2067 = i2057[9]
  var i2066 = []
  for(var i = 0; i < i2067.length; i += 1) {
    i2066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2067[i + 0]) );
  }
  i2056.materialFlags = i2066
  return i2056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2071 = data
  i2070.name = i2071[0]
  i2070.value = i2071[1]
  return i2070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2075 = data
  i2074.name = i2075[0]
  i2074.value = new pc.Color(i2075[1], i2075[2], i2075[3], i2075[4])
  return i2074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2079 = data
  i2078.name = i2079[0]
  i2078.value = new pc.Vec4( i2079[1], i2079[2], i2079[3], i2079[4] )
  return i2078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2083 = data
  i2082.name = i2083[0]
  request.r(i2083[1], i2083[2], 0, i2082, 'value')
  return i2082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2087 = data
  i2086.name = i2087[0]
  i2086.enabled = !!i2087[1]
  return i2086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2089 = data
  i2088.name = i2089[0]
  i2088.width = i2089[1]
  i2088.height = i2089[2]
  i2088.mipmapCount = i2089[3]
  i2088.anisoLevel = i2089[4]
  i2088.filterMode = i2089[5]
  i2088.hdr = !!i2089[6]
  i2088.format = i2089[7]
  i2088.wrapMode = i2089[8]
  i2088.alphaIsTransparency = !!i2089[9]
  i2088.alphaSource = i2089[10]
  i2088.graphicsFormat = i2089[11]
  i2088.sRGBTexture = !!i2089[12]
  i2088.desiredColorSpace = i2089[13]
  i2088.wrapU = i2089[14]
  i2088.wrapV = i2089[15]
  return i2088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i2090 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i2091 = data
  i2090.name = i2091[0]
  i2090.atlasId = i2091[1]
  i2090.mipmapCount = i2091[2]
  i2090.hdr = !!i2091[3]
  i2090.size = i2091[4]
  i2090.anisoLevel = i2091[5]
  i2090.filterMode = i2091[6]
  var i2093 = i2091[7]
  var i2092 = []
  for(var i = 0; i < i2093.length; i += 4) {
    i2092.push( UnityEngine.Rect.MinMaxRect(i2093[i + 0], i2093[i + 1], i2093[i + 2], i2093[i + 3]) );
  }
  i2090.rects = i2092
  i2090.wrapU = i2091[8]
  i2090.wrapV = i2091[9]
  return i2090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2097 = data
  i2096.name = i2097[0]
  i2096.index = i2097[1]
  i2096.startup = !!i2097[2]
  return i2096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2099 = data
  i2098.aspect = i2099[0]
  i2098.orthographic = !!i2099[1]
  i2098.orthographicSize = i2099[2]
  i2098.backgroundColor = new pc.Color(i2099[3], i2099[4], i2099[5], i2099[6])
  i2098.nearClipPlane = i2099[7]
  i2098.farClipPlane = i2099[8]
  i2098.fieldOfView = i2099[9]
  i2098.depth = i2099[10]
  i2098.clearFlags = i2099[11]
  i2098.cullingMask = i2099[12]
  i2098.rect = i2099[13]
  request.r(i2099[14], i2099[15], 0, i2098, 'targetTexture')
  i2098.usePhysicalProperties = !!i2099[16]
  i2098.focalLength = i2099[17]
  i2098.sensorSize = new pc.Vec2( i2099[18], i2099[19] )
  i2098.lensShift = new pc.Vec2( i2099[20], i2099[21] )
  i2098.gateFit = i2099[22]
  i2098.commandBufferCount = i2099[23]
  i2098.cameraType = i2099[24]
  i2098.enabled = !!i2099[25]
  return i2098
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalCameraData"] = function (request, data, root) {
  var i2100 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalCameraData' )
  var i2101 = data
  i2100.m_RenderShadows = !!i2101[0]
  i2100.m_RequiresDepthTextureOption = i2101[1]
  i2100.m_RequiresOpaqueTextureOption = i2101[2]
  i2100.m_CameraType = i2101[3]
  var i2103 = i2101[4]
  var i2102 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Camera')))
  for(var i = 0; i < i2103.length; i += 2) {
  request.r(i2103[i + 0], i2103[i + 1], 1, i2102, '')
  }
  i2100.m_Cameras = i2102
  i2100.m_RendererIndex = i2101[5]
  i2100.m_VolumeLayerMask = UnityEngine.LayerMask.FromIntegerValue( i2101[6] )
  request.r(i2101[7], i2101[8], 0, i2100, 'm_VolumeTrigger')
  i2100.m_VolumeFrameworkUpdateModeOption = i2101[9]
  i2100.m_RenderPostProcessing = !!i2101[10]
  i2100.m_Antialiasing = i2101[11]
  i2100.m_AntialiasingQuality = i2101[12]
  i2100.m_StopNaN = !!i2101[13]
  i2100.m_Dithering = !!i2101[14]
  i2100.m_ClearDepth = !!i2101[15]
  i2100.m_AllowXRRendering = !!i2101[16]
  i2100.m_AllowHDROutput = !!i2101[17]
  i2100.m_UseScreenCoordOverride = !!i2101[18]
  i2100.m_ScreenSizeOverride = new pc.Vec4( i2101[19], i2101[20], i2101[21], i2101[22] )
  i2100.m_ScreenCoordScaleBias = new pc.Vec4( i2101[23], i2101[24], i2101[25], i2101[26] )
  i2100.m_RequiresDepthTexture = !!i2101[27]
  i2100.m_RequiresColorTexture = !!i2101[28]
  i2100.m_Version = i2101[29]
  i2100.m_TaaSettings = request.d('UnityEngine.Rendering.Universal.TemporalAA+Settings', i2101[30], i2100.m_TaaSettings)
  return i2100
}

Deserializers["UnityEngine.Rendering.Universal.TemporalAA+Settings"] = function (request, data, root) {
  var i2106 = root || request.c( 'UnityEngine.Rendering.Universal.TemporalAA+Settings' )
  var i2107 = data
  i2106.m_Quality = i2107[0]
  i2106.m_FrameInfluence = i2107[1]
  i2106.m_JitterScale = i2107[2]
  i2106.m_MipBias = i2107[3]
  i2106.m_VarianceClampScale = i2107[4]
  i2106.m_ContrastAdaptiveSharpening = i2107[5]
  return i2106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2109 = data
  i2108.name = i2109[0]
  i2108.tagId = i2109[1]
  i2108.enabled = !!i2109[2]
  i2108.isStatic = !!i2109[3]
  i2108.layer = i2109[4]
  return i2108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2111 = data
  i2110.type = i2111[0]
  i2110.color = new pc.Color(i2111[1], i2111[2], i2111[3], i2111[4])
  i2110.cullingMask = i2111[5]
  i2110.intensity = i2111[6]
  i2110.range = i2111[7]
  i2110.spotAngle = i2111[8]
  i2110.shadows = i2111[9]
  i2110.shadowNormalBias = i2111[10]
  i2110.shadowBias = i2111[11]
  i2110.shadowStrength = i2111[12]
  i2110.shadowResolution = i2111[13]
  i2110.lightmapBakeType = i2111[14]
  i2110.renderMode = i2111[15]
  request.r(i2111[16], i2111[17], 0, i2110, 'cookie')
  i2110.cookieSize = i2111[18]
  i2110.shadowNearPlane = i2111[19]
  i2110.occlusionMaskChannel = i2111[20]
  i2110.isBaked = !!i2111[21]
  i2110.mixedLightingMode = i2111[22]
  i2110.enabled = !!i2111[23]
  return i2110
}

Deserializers["UnityEngine.Rendering.Volume"] = function (request, data, root) {
  var i2112 = root || request.c( 'UnityEngine.Rendering.Volume' )
  var i2113 = data
  i2112.priority = i2113[0]
  i2112.blendDistance = i2113[1]
  i2112.weight = i2113[2]
  request.r(i2113[3], i2113[4], 0, i2112, 'sharedProfile')
  i2112.m_IsGlobal = !!i2113[5]
  return i2112
}

Deserializers["HHGame"] = function (request, data, root) {
  var i2114 = root || request.c( 'HHGame' )
  var i2115 = data
  i2114.startRadius = i2115[0]
  i2114.growth = i2115[1]
  i2114.edge = i2115[2]
  i2114.playSeconds = i2115[3]
  i2114.slowMoScale = i2115[4]
  i2114.mode = i2115[5]
  i2114.phase = i2115[6]
  i2114.eaten = i2115[7]
  i2114.total = i2115[8]
  return i2114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2117 = data
  i2116.ambientIntensity = i2117[0]
  i2116.reflectionIntensity = i2117[1]
  i2116.ambientMode = i2117[2]
  i2116.ambientLight = new pc.Color(i2117[3], i2117[4], i2117[5], i2117[6])
  i2116.ambientSkyColor = new pc.Color(i2117[7], i2117[8], i2117[9], i2117[10])
  i2116.ambientGroundColor = new pc.Color(i2117[11], i2117[12], i2117[13], i2117[14])
  i2116.ambientEquatorColor = new pc.Color(i2117[15], i2117[16], i2117[17], i2117[18])
  i2116.fogColor = new pc.Color(i2117[19], i2117[20], i2117[21], i2117[22])
  i2116.fogEndDistance = i2117[23]
  i2116.fogStartDistance = i2117[24]
  i2116.fogDensity = i2117[25]
  i2116.fog = !!i2117[26]
  request.r(i2117[27], i2117[28], 0, i2116, 'skybox')
  i2116.fogMode = i2117[29]
  var i2119 = i2117[30]
  var i2118 = []
  for(var i = 0; i < i2119.length; i += 1) {
    i2118.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2119[i + 0]) );
  }
  i2116.lightmaps = i2118
  i2116.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2117[31], i2116.lightProbes)
  i2116.lightmapsMode = i2117[32]
  i2116.mixedBakeMode = i2117[33]
  i2116.environmentLightingMode = i2117[34]
  i2116.ambientProbe = new pc.SphericalHarmonicsL2(i2117[35])
  request.r(i2117[36], i2117[37], 0, i2116, 'customReflection')
  request.r(i2117[38], i2117[39], 0, i2116, 'defaultReflection')
  i2116.defaultReflectionMode = i2117[40]
  i2116.defaultReflectionResolution = i2117[41]
  i2116.sunLightObjectId = i2117[42]
  i2116.pixelLightCount = i2117[43]
  i2116.defaultReflectionHDR = !!i2117[44]
  i2116.hasLightDataAsset = !!i2117[45]
  i2116.hasManualGenerate = !!i2117[46]
  return i2116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2123 = data
  request.r(i2123[0], i2123[1], 0, i2122, 'lightmapColor')
  request.r(i2123[2], i2123[3], 0, i2122, 'lightmapDirection')
  request.r(i2123[4], i2123[5], 0, i2122, 'shadowMask')
  return i2122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2124 = root || new UnityEngine.LightProbes()
  var i2125 = data
  return i2124
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2133 = data
  i2132.pivot = new pc.Vec2( i2133[0], i2133[1] )
  i2132.anchorMin = new pc.Vec2( i2133[2], i2133[3] )
  i2132.anchorMax = new pc.Vec2( i2133[4], i2133[5] )
  i2132.sizeDelta = new pc.Vec2( i2133[6], i2133[7] )
  i2132.anchoredPosition3D = new pc.Vec3( i2133[8], i2133[9], i2133[10] )
  i2132.rotation = new pc.Quat(i2133[11], i2133[12], i2133[13], i2133[14])
  i2132.scale = new pc.Vec3( i2133[15], i2133[16], i2133[17] )
  return i2132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2135 = data
  i2134.planeDistance = i2135[0]
  i2134.referencePixelsPerUnit = i2135[1]
  i2134.isFallbackOverlay = !!i2135[2]
  i2134.renderMode = i2135[3]
  i2134.renderOrder = i2135[4]
  i2134.sortingLayerName = i2135[5]
  i2134.sortingOrder = i2135[6]
  i2134.scaleFactor = i2135[7]
  request.r(i2135[8], i2135[9], 0, i2134, 'worldCamera')
  i2134.overrideSorting = !!i2135[10]
  i2134.pixelPerfect = !!i2135[11]
  i2134.targetDisplay = i2135[12]
  i2134.overridePixelPerfect = !!i2135[13]
  i2134.enabled = !!i2135[14]
  return i2134
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2136 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2137 = data
  i2136.m_UiScaleMode = i2137[0]
  i2136.m_ReferencePixelsPerUnit = i2137[1]
  i2136.m_ScaleFactor = i2137[2]
  i2136.m_ReferenceResolution = new pc.Vec2( i2137[3], i2137[4] )
  i2136.m_ScreenMatchMode = i2137[5]
  i2136.m_MatchWidthOrHeight = i2137[6]
  i2136.m_PhysicalUnit = i2137[7]
  i2136.m_FallbackScreenDPI = i2137[8]
  i2136.m_DefaultSpriteDPI = i2137[9]
  i2136.m_DynamicPixelsPerUnit = i2137[10]
  i2136.m_PresetInfoIsWorld = !!i2137[11]
  return i2136
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2138 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2139 = data
  i2138.m_IgnoreReversedGraphics = !!i2139[0]
  i2138.m_BlockingObjects = i2139[1]
  i2138.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2139[2] )
  return i2138
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerCanvas"] = function (request, data, root) {
  var i2140 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerCanvas' )
  var i2141 = data
  request.r(i2141[0], i2141[1], 0, i2140, 'panelPrefab')
  var i2143 = i2141[2]
  var i2142 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIPrefabBundle')))
  for(var i = 0; i < i2143.length; i += 1) {
    i2142.add(request.d('UnityEngine.Rendering.UI.DebugUIPrefabBundle', i2143[i + 0]));
  }
  i2140.prefabs = i2142
  return i2140
}

Deserializers["UnityEngine.Rendering.UI.DebugUIPrefabBundle"] = function (request, data, root) {
  var i2146 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIPrefabBundle' )
  var i2147 = data
  i2146.type = i2147[0]
  request.r(i2147[1], i2147[2], 0, i2146, 'prefab')
  return i2146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2149 = data
  i2148.cullTransparentMesh = !!i2149[0]
  return i2148
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2150 = root || request.c( 'UnityEngine.UI.Image' )
  var i2151 = data
  request.r(i2151[0], i2151[1], 0, i2150, 'm_Sprite')
  i2150.m_Type = i2151[2]
  i2150.m_PreserveAspect = !!i2151[3]
  i2150.m_FillCenter = !!i2151[4]
  i2150.m_FillMethod = i2151[5]
  i2150.m_FillAmount = i2151[6]
  i2150.m_FillClockwise = !!i2151[7]
  i2150.m_FillOrigin = i2151[8]
  i2150.m_UseSpriteMesh = !!i2151[9]
  i2150.m_PixelsPerUnitMultiplier = i2151[10]
  request.r(i2151[11], i2151[12], 0, i2150, 'm_Material')
  i2150.m_Maskable = !!i2151[13]
  i2150.m_Color = new pc.Color(i2151[14], i2151[15], i2151[16], i2151[17])
  i2150.m_RaycastTarget = !!i2151[18]
  i2150.m_RaycastPadding = new pc.Vec4( i2151[19], i2151[20], i2151[21], i2151[22] )
  return i2150
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i2152 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i2153 = data
  i2152.m_Spacing = i2153[0]
  i2152.m_ChildForceExpandWidth = !!i2153[1]
  i2152.m_ChildForceExpandHeight = !!i2153[2]
  i2152.m_ChildControlWidth = !!i2153[3]
  i2152.m_ChildControlHeight = !!i2153[4]
  i2152.m_ChildScaleWidth = !!i2153[5]
  i2152.m_ChildScaleHeight = !!i2153[6]
  i2152.m_ReverseArrangement = !!i2153[7]
  i2152.m_Padding = UnityEngine.RectOffset.FromPaddings(i2153[8], i2153[9], i2153[10], i2153[11])
  i2152.m_ChildAlignment = i2153[12]
  return i2152
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i2154 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i2155 = data
  i2154.m_HorizontalFit = i2155[0]
  i2154.m_VerticalFit = i2155[1]
  return i2154
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerContainer"] = function (request, data, root) {
  var i2156 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerContainer' )
  var i2157 = data
  request.r(i2157[0], i2157[1], 0, i2156, 'contentHolder')
  return i2156
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerPanel"] = function (request, data, root) {
  var i2158 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerPanel' )
  var i2159 = data
  request.r(i2159[0], i2159[1], 0, i2158, 'nameLabel')
  request.r(i2159[2], i2159[3], 0, i2158, 'scrollRect')
  request.r(i2159[4], i2159[5], 0, i2158, 'viewport')
  request.r(i2159[6], i2159[7], 0, i2158, 'Canvas')
  return i2158
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i2160 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i2161 = data
  i2160.m_IgnoreLayout = !!i2161[0]
  i2160.m_MinWidth = i2161[1]
  i2160.m_MinHeight = i2161[2]
  i2160.m_PreferredWidth = i2161[3]
  i2160.m_PreferredHeight = i2161[4]
  i2160.m_FlexibleWidth = i2161[5]
  i2160.m_FlexibleHeight = i2161[6]
  i2160.m_LayoutPriority = i2161[7]
  return i2160
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2162 = root || request.c( 'UnityEngine.UI.Button' )
  var i2163 = data
  i2162.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2163[0], i2162.m_OnClick)
  i2162.m_Navigation = request.d('UnityEngine.UI.Navigation', i2163[1], i2162.m_Navigation)
  i2162.m_Transition = i2163[2]
  i2162.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2163[3], i2162.m_Colors)
  i2162.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2163[4], i2162.m_SpriteState)
  i2162.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2163[5], i2162.m_AnimationTriggers)
  i2162.m_Interactable = !!i2163[6]
  request.r(i2163[7], i2163[8], 0, i2162, 'm_TargetGraphic')
  return i2162
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2164 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2165 = data
  i2164.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2165[0], i2164.m_PersistentCalls)
  return i2164
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2166 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2167 = data
  var i2169 = i2167[0]
  var i2168 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2169.length; i += 1) {
    i2168.add(request.d('UnityEngine.Events.PersistentCall', i2169[i + 0]));
  }
  i2166.m_Calls = i2168
  return i2166
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2172 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2173 = data
  request.r(i2173[0], i2173[1], 0, i2172, 'm_Target')
  i2172.m_TargetAssemblyTypeName = i2173[2]
  i2172.m_MethodName = i2173[3]
  i2172.m_Mode = i2173[4]
  i2172.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2173[5], i2172.m_Arguments)
  i2172.m_CallState = i2173[6]
  return i2172
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2174 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2175 = data
  request.r(i2175[0], i2175[1], 0, i2174, 'm_ObjectArgument')
  i2174.m_ObjectArgumentAssemblyTypeName = i2175[2]
  i2174.m_IntArgument = i2175[3]
  i2174.m_FloatArgument = i2175[4]
  i2174.m_StringArgument = i2175[5]
  i2174.m_BoolArgument = !!i2175[6]
  return i2174
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2176 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2177 = data
  i2176.m_Mode = i2177[0]
  i2176.m_WrapAround = !!i2177[1]
  request.r(i2177[2], i2177[3], 0, i2176, 'm_SelectOnUp')
  request.r(i2177[4], i2177[5], 0, i2176, 'm_SelectOnDown')
  request.r(i2177[6], i2177[7], 0, i2176, 'm_SelectOnLeft')
  request.r(i2177[8], i2177[9], 0, i2176, 'm_SelectOnRight')
  return i2176
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2178 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2179 = data
  i2178.m_NormalColor = new pc.Color(i2179[0], i2179[1], i2179[2], i2179[3])
  i2178.m_HighlightedColor = new pc.Color(i2179[4], i2179[5], i2179[6], i2179[7])
  i2178.m_PressedColor = new pc.Color(i2179[8], i2179[9], i2179[10], i2179[11])
  i2178.m_SelectedColor = new pc.Color(i2179[12], i2179[13], i2179[14], i2179[15])
  i2178.m_DisabledColor = new pc.Color(i2179[16], i2179[17], i2179[18], i2179[19])
  i2178.m_ColorMultiplier = i2179[20]
  i2178.m_FadeDuration = i2179[21]
  return i2178
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2180 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2181 = data
  request.r(i2181[0], i2181[1], 0, i2180, 'm_HighlightedSprite')
  request.r(i2181[2], i2181[3], 0, i2180, 'm_PressedSprite')
  request.r(i2181[4], i2181[5], 0, i2180, 'm_SelectedSprite')
  request.r(i2181[6], i2181[7], 0, i2180, 'm_DisabledSprite')
  return i2180
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2182 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2183 = data
  i2182.m_NormalTrigger = i2183[0]
  i2182.m_HighlightedTrigger = i2183[1]
  i2182.m_PressedTrigger = i2183[2]
  i2182.m_SelectedTrigger = i2183[3]
  i2182.m_DisabledTrigger = i2183[4]
  return i2182
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2184 = root || request.c( 'UnityEngine.UI.Text' )
  var i2185 = data
  i2184.m_FontData = request.d('UnityEngine.UI.FontData', i2185[0], i2184.m_FontData)
  i2184.m_Text = i2185[1]
  request.r(i2185[2], i2185[3], 0, i2184, 'm_Material')
  i2184.m_Maskable = !!i2185[4]
  i2184.m_Color = new pc.Color(i2185[5], i2185[6], i2185[7], i2185[8])
  i2184.m_RaycastTarget = !!i2185[9]
  i2184.m_RaycastPadding = new pc.Vec4( i2185[10], i2185[11], i2185[12], i2185[13] )
  return i2184
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2186 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2187 = data
  request.r(i2187[0], i2187[1], 0, i2186, 'm_Font')
  i2186.m_FontSize = i2187[2]
  i2186.m_FontStyle = i2187[3]
  i2186.m_BestFit = !!i2187[4]
  i2186.m_MinSize = i2187[5]
  i2186.m_MaxSize = i2187[6]
  i2186.m_Alignment = i2187[7]
  i2186.m_AlignByGeometry = !!i2187[8]
  i2186.m_RichText = !!i2187[9]
  i2186.m_HorizontalOverflow = i2187[10]
  i2186.m_VerticalOverflow = i2187[11]
  i2186.m_LineSpacing = i2187[12]
  return i2186
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i2188 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i2189 = data
  request.r(i2189[0], i2189[1], 0, i2188, 'm_Content')
  i2188.m_Horizontal = !!i2189[2]
  i2188.m_Vertical = !!i2189[3]
  i2188.m_MovementType = i2189[4]
  i2188.m_Elasticity = i2189[5]
  i2188.m_Inertia = !!i2189[6]
  i2188.m_DecelerationRate = i2189[7]
  i2188.m_ScrollSensitivity = i2189[8]
  request.r(i2189[9], i2189[10], 0, i2188, 'm_Viewport')
  request.r(i2189[11], i2189[12], 0, i2188, 'm_HorizontalScrollbar')
  request.r(i2189[13], i2189[14], 0, i2188, 'm_VerticalScrollbar')
  i2188.m_HorizontalScrollbarVisibility = i2189[15]
  i2188.m_VerticalScrollbarVisibility = i2189[16]
  i2188.m_HorizontalScrollbarSpacing = i2189[17]
  i2188.m_VerticalScrollbarSpacing = i2189[18]
  i2188.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i2189[19], i2188.m_OnValueChanged)
  return i2188
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i2190 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i2191 = data
  i2190.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2191[0], i2190.m_PersistentCalls)
  return i2190
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2192 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2193 = data
  i2192.m_ShowMaskGraphic = !!i2193[0]
  return i2192
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i2194 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i2195 = data
  request.r(i2195[0], i2195[1], 0, i2194, 'm_HandleRect')
  i2194.m_Direction = i2195[2]
  i2194.m_Value = i2195[3]
  i2194.m_Size = i2195[4]
  i2194.m_NumberOfSteps = i2195[5]
  i2194.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i2195[6], i2194.m_OnValueChanged)
  i2194.m_Navigation = request.d('UnityEngine.UI.Navigation', i2195[7], i2194.m_Navigation)
  i2194.m_Transition = i2195[8]
  i2194.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2195[9], i2194.m_Colors)
  i2194.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2195[10], i2194.m_SpriteState)
  i2194.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2195[11], i2194.m_AnimationTriggers)
  i2194.m_Interactable = !!i2195[12]
  request.r(i2195[13], i2195[14], 0, i2194, 'm_TargetGraphic')
  return i2194
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i2196 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i2197 = data
  i2196.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2197[0], i2196.m_PersistentCalls)
  return i2196
}

Deserializers["UnityEngine.EventSystems.EventTrigger"] = function (request, data, root) {
  var i2198 = root || request.c( 'UnityEngine.EventSystems.EventTrigger' )
  var i2199 = data
  var i2201 = i2199[0]
  var i2200 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.EventSystems.EventTrigger+Entry')))
  for(var i = 0; i < i2201.length; i += 1) {
    i2200.add(request.d('UnityEngine.EventSystems.EventTrigger+Entry', i2201[i + 0]));
  }
  i2198.m_Delegates = i2200
  return i2198
}

Deserializers["UnityEngine.EventSystems.EventTrigger+Entry"] = function (request, data, root) {
  var i2204 = root || request.c( 'UnityEngine.EventSystems.EventTrigger+Entry' )
  var i2205 = data
  i2204.eventID = i2205[0]
  i2204.callback = request.d('UnityEngine.EventSystems.EventTrigger+TriggerEvent', i2205[1], i2204.callback)
  return i2204
}

Deserializers["UnityEngine.EventSystems.EventTrigger+TriggerEvent"] = function (request, data, root) {
  var i2206 = root || request.c( 'UnityEngine.EventSystems.EventTrigger+TriggerEvent' )
  var i2207 = data
  i2206.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2207[0], i2206.m_PersistentCalls)
  return i2206
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerValue"] = function (request, data, root) {
  var i2208 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerValue' )
  var i2209 = data
  request.r(i2209[0], i2209[1], 0, i2208, 'nameLabel')
  request.r(i2209[2], i2209[3], 0, i2208, 'valueLabel')
  i2208.colorDefault = new pc.Color(i2209[4], i2209[5], i2209[6], i2209[7])
  i2208.colorSelected = new pc.Color(i2209[8], i2209[9], i2209[10], i2209[11])
  return i2208
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerToggle"] = function (request, data, root) {
  var i2210 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerToggle' )
  var i2211 = data
  request.r(i2211[0], i2211[1], 0, i2210, 'nameLabel')
  request.r(i2211[2], i2211[3], 0, i2210, 'valueToggle')
  request.r(i2211[4], i2211[5], 0, i2210, 'checkmarkImage')
  i2210.colorDefault = new pc.Color(i2211[6], i2211[7], i2211[8], i2211[9])
  i2210.colorSelected = new pc.Color(i2211[10], i2211[11], i2211[12], i2211[13])
  return i2210
}

Deserializers["UnityEngine.UI.Toggle"] = function (request, data, root) {
  var i2212 = root || request.c( 'UnityEngine.UI.Toggle' )
  var i2213 = data
  i2212.toggleTransition = i2213[0]
  request.r(i2213[1], i2213[2], 0, i2212, 'graphic')
  i2212.onValueChanged = request.d('UnityEngine.UI.Toggle+ToggleEvent', i2213[3], i2212.onValueChanged)
  request.r(i2213[4], i2213[5], 0, i2212, 'm_Group')
  i2212.m_IsOn = !!i2213[6]
  i2212.m_Navigation = request.d('UnityEngine.UI.Navigation', i2213[7], i2212.m_Navigation)
  i2212.m_Transition = i2213[8]
  i2212.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2213[9], i2212.m_Colors)
  i2212.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2213[10], i2212.m_SpriteState)
  i2212.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2213[11], i2212.m_AnimationTriggers)
  i2212.m_Interactable = !!i2213[12]
  request.r(i2213[13], i2213[14], 0, i2212, 'm_TargetGraphic')
  return i2212
}

Deserializers["UnityEngine.UI.Toggle+ToggleEvent"] = function (request, data, root) {
  var i2214 = root || request.c( 'UnityEngine.UI.Toggle+ToggleEvent' )
  var i2215 = data
  i2214.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2215[0], i2214.m_PersistentCalls)
  return i2214
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIntField"] = function (request, data, root) {
  var i2216 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIntField' )
  var i2217 = data
  request.r(i2217[0], i2217[1], 0, i2216, 'nameLabel')
  request.r(i2217[2], i2217[3], 0, i2216, 'valueLabel')
  i2216.colorDefault = new pc.Color(i2217[4], i2217[5], i2217[6], i2217[7])
  i2216.colorSelected = new pc.Color(i2217[8], i2217[9], i2217[10], i2217[11])
  return i2216
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerUIntField"] = function (request, data, root) {
  var i2218 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerUIntField' )
  var i2219 = data
  request.r(i2219[0], i2219[1], 0, i2218, 'nameLabel')
  request.r(i2219[2], i2219[3], 0, i2218, 'valueLabel')
  i2218.colorDefault = new pc.Color(i2219[4], i2219[5], i2219[6], i2219[7])
  i2218.colorSelected = new pc.Color(i2219[8], i2219[9], i2219[10], i2219[11])
  return i2218
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerFloatField"] = function (request, data, root) {
  var i2220 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerFloatField' )
  var i2221 = data
  request.r(i2221[0], i2221[1], 0, i2220, 'nameLabel')
  request.r(i2221[2], i2221[3], 0, i2220, 'valueLabel')
  i2220.colorDefault = new pc.Color(i2221[4], i2221[5], i2221[6], i2221[7])
  i2220.colorSelected = new pc.Color(i2221[8], i2221[9], i2221[10], i2221[11])
  return i2220
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerEnumField"] = function (request, data, root) {
  var i2222 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerEnumField' )
  var i2223 = data
  request.r(i2223[0], i2223[1], 0, i2222, 'nextButtonText')
  request.r(i2223[2], i2223[3], 0, i2222, 'previousButtonText')
  request.r(i2223[4], i2223[5], 0, i2222, 'nameLabel')
  request.r(i2223[6], i2223[7], 0, i2222, 'valueLabel')
  i2222.colorDefault = new pc.Color(i2223[8], i2223[9], i2223[10], i2223[11])
  i2222.colorSelected = new pc.Color(i2223[12], i2223[13], i2223[14], i2223[15])
  return i2222
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerButton"] = function (request, data, root) {
  var i2224 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerButton' )
  var i2225 = data
  request.r(i2225[0], i2225[1], 0, i2224, 'nameLabel')
  i2224.colorDefault = new pc.Color(i2225[2], i2225[3], i2225[4], i2225[5])
  i2224.colorSelected = new pc.Color(i2225[6], i2225[7], i2225[8], i2225[9])
  return i2224
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerFoldout"] = function (request, data, root) {
  var i2226 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerFoldout' )
  var i2227 = data
  request.r(i2227[0], i2227[1], 0, i2226, 'nameLabel')
  request.r(i2227[2], i2227[3], 0, i2226, 'valueToggle')
  i2226.colorDefault = new pc.Color(i2227[4], i2227[5], i2227[6], i2227[7])
  i2226.colorSelected = new pc.Color(i2227[8], i2227[9], i2227[10], i2227[11])
  return i2226
}

Deserializers["UnityEngine.Rendering.UI.UIFoldout"] = function (request, data, root) {
  var i2228 = root || request.c( 'UnityEngine.Rendering.UI.UIFoldout' )
  var i2229 = data
  request.r(i2229[0], i2229[1], 0, i2228, 'content')
  request.r(i2229[2], i2229[3], 0, i2228, 'arrowOpened')
  request.r(i2229[4], i2229[5], 0, i2228, 'arrowClosed')
  i2228.toggleTransition = i2229[6]
  request.r(i2229[7], i2229[8], 0, i2228, 'graphic')
  i2228.onValueChanged = request.d('UnityEngine.UI.Toggle+ToggleEvent', i2229[9], i2228.onValueChanged)
  request.r(i2229[10], i2229[11], 0, i2228, 'm_Group')
  i2228.m_IsOn = !!i2229[12]
  i2228.m_Navigation = request.d('UnityEngine.UI.Navigation', i2229[13], i2228.m_Navigation)
  i2228.m_Transition = i2229[14]
  i2228.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2229[15], i2228.m_Colors)
  i2228.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2229[16], i2228.m_SpriteState)
  i2228.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2229[17], i2228.m_AnimationTriggers)
  i2228.m_Interactable = !!i2229[18]
  request.r(i2229[19], i2229[20], 0, i2228, 'm_TargetGraphic')
  return i2228
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerColor"] = function (request, data, root) {
  var i2230 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerColor' )
  var i2231 = data
  request.r(i2231[0], i2231[1], 0, i2230, 'nameLabel')
  request.r(i2231[2], i2231[3], 0, i2230, 'valueToggle')
  request.r(i2231[4], i2231[5], 0, i2230, 'colorImage')
  request.r(i2231[6], i2231[7], 0, i2230, 'fieldR')
  request.r(i2231[8], i2231[9], 0, i2230, 'fieldG')
  request.r(i2231[10], i2231[11], 0, i2230, 'fieldB')
  request.r(i2231[12], i2231[13], 0, i2230, 'fieldA')
  i2230.colorDefault = new pc.Color(i2231[14], i2231[15], i2231[16], i2231[17])
  i2230.colorSelected = new pc.Color(i2231[18], i2231[19], i2231[20], i2231[21])
  return i2230
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField"] = function (request, data, root) {
  var i2232 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField' )
  var i2233 = data
  request.r(i2233[0], i2233[1], 0, i2232, 'nameLabel')
  request.r(i2233[2], i2233[3], 0, i2232, 'valueLabel')
  i2232.colorDefault = new pc.Color(i2233[4], i2233[5], i2233[6], i2233[7])
  i2232.colorSelected = new pc.Color(i2233[8], i2233[9], i2233[10], i2233[11])
  return i2232
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector2"] = function (request, data, root) {
  var i2234 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector2' )
  var i2235 = data
  request.r(i2235[0], i2235[1], 0, i2234, 'nameLabel')
  request.r(i2235[2], i2235[3], 0, i2234, 'valueToggle')
  request.r(i2235[4], i2235[5], 0, i2234, 'fieldX')
  request.r(i2235[6], i2235[7], 0, i2234, 'fieldY')
  i2234.colorDefault = new pc.Color(i2235[8], i2235[9], i2235[10], i2235[11])
  i2234.colorSelected = new pc.Color(i2235[12], i2235[13], i2235[14], i2235[15])
  return i2234
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector3"] = function (request, data, root) {
  var i2236 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector3' )
  var i2237 = data
  request.r(i2237[0], i2237[1], 0, i2236, 'nameLabel')
  request.r(i2237[2], i2237[3], 0, i2236, 'valueToggle')
  request.r(i2237[4], i2237[5], 0, i2236, 'fieldX')
  request.r(i2237[6], i2237[7], 0, i2236, 'fieldY')
  request.r(i2237[8], i2237[9], 0, i2236, 'fieldZ')
  i2236.colorDefault = new pc.Color(i2237[10], i2237[11], i2237[12], i2237[13])
  i2236.colorSelected = new pc.Color(i2237[14], i2237[15], i2237[16], i2237[17])
  return i2236
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVector4"] = function (request, data, root) {
  var i2238 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVector4' )
  var i2239 = data
  request.r(i2239[0], i2239[1], 0, i2238, 'nameLabel')
  request.r(i2239[2], i2239[3], 0, i2238, 'valueToggle')
  request.r(i2239[4], i2239[5], 0, i2238, 'fieldX')
  request.r(i2239[6], i2239[7], 0, i2238, 'fieldY')
  request.r(i2239[8], i2239[9], 0, i2238, 'fieldZ')
  request.r(i2239[10], i2239[11], 0, i2238, 'fieldW')
  i2238.colorDefault = new pc.Color(i2239[12], i2239[13], i2239[14], i2239[15])
  i2238.colorSelected = new pc.Color(i2239[16], i2239[17], i2239[18], i2239[19])
  return i2238
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerVBox"] = function (request, data, root) {
  var i2240 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerVBox' )
  var i2241 = data
  i2240.colorDefault = new pc.Color(i2241[0], i2241[1], i2241[2], i2241[3])
  i2240.colorSelected = new pc.Color(i2241[4], i2241[5], i2241[6], i2241[7])
  return i2240
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i2242 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i2243 = data
  i2242.m_Spacing = i2243[0]
  i2242.m_ChildForceExpandWidth = !!i2243[1]
  i2242.m_ChildForceExpandHeight = !!i2243[2]
  i2242.m_ChildControlWidth = !!i2243[3]
  i2242.m_ChildControlHeight = !!i2243[4]
  i2242.m_ChildScaleWidth = !!i2243[5]
  i2242.m_ChildScaleHeight = !!i2243[6]
  i2242.m_ReverseArrangement = !!i2243[7]
  i2242.m_Padding = UnityEngine.RectOffset.FromPaddings(i2243[8], i2243[9], i2243[10], i2243[11])
  i2242.m_ChildAlignment = i2243[12]
  return i2242
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerHBox"] = function (request, data, root) {
  var i2244 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerHBox' )
  var i2245 = data
  i2244.colorDefault = new pc.Color(i2245[0], i2245[1], i2245[2], i2245[3])
  i2244.colorSelected = new pc.Color(i2245[4], i2245[5], i2245[6], i2245[7])
  return i2244
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerGroup"] = function (request, data, root) {
  var i2246 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerGroup' )
  var i2247 = data
  request.r(i2247[0], i2247[1], 0, i2246, 'nameLabel')
  request.r(i2247[2], i2247[3], 0, i2246, 'header')
  i2246.colorDefault = new pc.Color(i2247[4], i2247[5], i2247[6], i2247[7])
  i2246.colorSelected = new pc.Color(i2247[8], i2247[9], i2247[10], i2247[11])
  return i2246
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerBitField"] = function (request, data, root) {
  var i2248 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerBitField' )
  var i2249 = data
  request.r(i2249[0], i2249[1], 0, i2248, 'nameLabel')
  request.r(i2249[2], i2249[3], 0, i2248, 'valueToggle')
  var i2251 = i2249[4]
  var i2250 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle')))
  for(var i = 0; i < i2251.length; i += 2) {
  request.r(i2251[i + 0], i2251[i + 1], 1, i2250, '')
  }
  i2248.toggles = i2250
  i2248.colorDefault = new pc.Color(i2249[5], i2249[6], i2249[7], i2249[8])
  i2248.colorSelected = new pc.Color(i2249[9], i2249[10], i2249[11], i2249[12])
  return i2248
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle"] = function (request, data, root) {
  var i2254 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle' )
  var i2255 = data
  request.r(i2255[0], i2255[1], 0, i2254, 'nameLabel')
  request.r(i2255[2], i2255[3], 0, i2254, 'valueToggle')
  request.r(i2255[4], i2255[5], 0, i2254, 'checkmarkImage')
  i2254.colorDefault = new pc.Color(i2255[6], i2255[7], i2255[8], i2255[9])
  i2254.colorSelected = new pc.Color(i2255[10], i2255[11], i2255[12], i2255[13])
  return i2254
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory"] = function (request, data, root) {
  var i2256 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory' )
  var i2257 = data
  request.r(i2257[0], i2257[1], 0, i2256, 'nameLabel')
  request.r(i2257[2], i2257[3], 0, i2256, 'valueToggle')
  request.r(i2257[4], i2257[5], 0, i2256, 'checkmarkImage')
  i2256.colorDefault = new pc.Color(i2257[6], i2257[7], i2257[8], i2257[9])
  i2256.colorSelected = new pc.Color(i2257[10], i2257[11], i2257[12], i2257[13])
  return i2256
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory"] = function (request, data, root) {
  var i2258 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory' )
  var i2259 = data
  request.r(i2259[0], i2259[1], 0, i2258, 'nextButtonText')
  request.r(i2259[2], i2259[3], 0, i2258, 'previousButtonText')
  request.r(i2259[4], i2259[5], 0, i2258, 'nameLabel')
  request.r(i2259[6], i2259[7], 0, i2258, 'valueLabel')
  i2258.colorDefault = new pc.Color(i2259[8], i2259[9], i2259[10], i2259[11])
  i2258.colorSelected = new pc.Color(i2259[12], i2259[13], i2259[14], i2259[15])
  return i2258
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerRow"] = function (request, data, root) {
  var i2260 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerRow' )
  var i2261 = data
  request.r(i2261[0], i2261[1], 0, i2260, 'nameLabel')
  request.r(i2261[2], i2261[3], 0, i2260, 'valueToggle')
  i2260.colorDefault = new pc.Color(i2261[4], i2261[5], i2261[6], i2261[7])
  i2260.colorSelected = new pc.Color(i2261[8], i2261[9], i2261[10], i2261[11])
  return i2260
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerMessageBox"] = function (request, data, root) {
  var i2262 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerMessageBox' )
  var i2263 = data
  request.r(i2263[0], i2263[1], 0, i2262, 'nameLabel')
  i2262.colorDefault = new pc.Color(i2263[2], i2263[3], i2263[4], i2263[5])
  i2262.colorSelected = new pc.Color(i2263[6], i2263[7], i2263[8], i2263[9])
  return i2262
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerProgressBar"] = function (request, data, root) {
  var i2264 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerProgressBar' )
  var i2265 = data
  request.r(i2265[0], i2265[1], 0, i2264, 'nameLabel')
  request.r(i2265[2], i2265[3], 0, i2264, 'valueLabel')
  request.r(i2265[4], i2265[5], 0, i2264, 'progressBarRect')
  i2264.colorDefault = new pc.Color(i2265[6], i2265[7], i2265[8], i2265[9])
  i2264.colorSelected = new pc.Color(i2265[10], i2265[11], i2265[12], i2265[13])
  return i2264
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerValueTuple"] = function (request, data, root) {
  var i2266 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerValueTuple' )
  var i2267 = data
  request.r(i2267[0], i2267[1], 0, i2266, 'nameLabel')
  request.r(i2267[2], i2267[3], 0, i2266, 'valueLabel')
  i2266.colorDefault = new pc.Color(i2267[4], i2267[5], i2267[6], i2267[7])
  i2266.colorSelected = new pc.Color(i2267[8], i2267[9], i2267[10], i2267[11])
  return i2266
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObject"] = function (request, data, root) {
  var i2268 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObject' )
  var i2269 = data
  request.r(i2269[0], i2269[1], 0, i2268, 'nameLabel')
  request.r(i2269[2], i2269[3], 0, i2268, 'valueLabel')
  i2268.colorDefault = new pc.Color(i2269[4], i2269[5], i2269[6], i2269[7])
  i2268.colorSelected = new pc.Color(i2269[8], i2269[9], i2269[10], i2269[11])
  return i2268
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObjectList"] = function (request, data, root) {
  var i2270 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObjectList' )
  var i2271 = data
  request.r(i2271[0], i2271[1], 0, i2270, 'nextButtonText')
  request.r(i2271[2], i2271[3], 0, i2270, 'previousButtonText')
  request.r(i2271[4], i2271[5], 0, i2270, 'nameLabel')
  request.r(i2271[6], i2271[7], 0, i2270, 'valueLabel')
  i2270.colorDefault = new pc.Color(i2271[8], i2271[9], i2271[10], i2271[11])
  i2270.colorSelected = new pc.Color(i2271[12], i2271[13], i2271[14], i2271[15])
  return i2270
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField"] = function (request, data, root) {
  var i2272 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField' )
  var i2273 = data
  request.r(i2273[0], i2273[1], 0, i2272, 'nextButtonText')
  request.r(i2273[2], i2273[3], 0, i2272, 'previousButtonText')
  request.r(i2273[4], i2273[5], 0, i2272, 'nameLabel')
  request.r(i2273[6], i2273[7], 0, i2272, 'valueLabel')
  i2272.colorDefault = new pc.Color(i2273[8], i2273[9], i2273[10], i2273[11])
  i2272.colorSelected = new pc.Color(i2273[12], i2273[13], i2273[14], i2273[15])
  return i2272
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField"] = function (request, data, root) {
  var i2274 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField' )
  var i2275 = data
  request.r(i2275[0], i2275[1], 0, i2274, 'nameLabel')
  request.r(i2275[2], i2275[3], 0, i2274, 'valueToggle')
  var i2277 = i2275[4]
  var i2276 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle')))
  for(var i = 0; i < i2277.length; i += 2) {
  request.r(i2277[i + 0], i2277[i + 1], 1, i2276, '')
  }
  i2274.toggles = i2276
  i2274.colorDefault = new pc.Color(i2275[5], i2275[6], i2275[7], i2275[8])
  i2274.colorSelected = new pc.Color(i2275[9], i2275[10], i2275[11], i2275[12])
  return i2274
}

Deserializers["UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas"] = function (request, data, root) {
  var i2278 = root || request.c( 'UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas' )
  var i2279 = data
  request.r(i2279[0], i2279[1], 0, i2278, 'panel')
  request.r(i2279[2], i2279[3], 0, i2278, 'valuePrefab')
  return i2278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2281 = data
  i2280.position = new pc.Vec3( i2281[0], i2281[1], i2281[2] )
  i2280.scale = new pc.Vec3( i2281[3], i2281[4], i2281[5] )
  i2280.rotation = new pc.Quat(i2281[6], i2281[7], i2281[8], i2281[9])
  return i2280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2283 = data
  request.r(i2283[0], i2283[1], 0, i2282, 'sharedMesh')
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2285 = data
  request.r(i2285[0], i2285[1], 0, i2284, 'additionalVertexStreams')
  i2284.enabled = !!i2285[2]
  request.r(i2285[3], i2285[4], 0, i2284, 'sharedMaterial')
  var i2287 = i2285[5]
  var i2286 = []
  for(var i = 0; i < i2287.length; i += 2) {
  request.r(i2287[i + 0], i2287[i + 1], 2, i2286, '')
  }
  i2284.sharedMaterials = i2286
  i2284.receiveShadows = !!i2285[6]
  i2284.shadowCastingMode = i2285[7]
  i2284.sortingLayerID = i2285[8]
  i2284.sortingOrder = i2285[9]
  i2284.lightmapIndex = i2285[10]
  i2284.lightmapSceneIndex = i2285[11]
  i2284.lightmapScaleOffset = new pc.Vec4( i2285[12], i2285[13], i2285[14], i2285[15] )
  i2284.lightProbeUsage = i2285[16]
  i2284.reflectionProbeUsage = i2285[17]
  return i2284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2291 = data
  i2290.name = i2291[0]
  i2290.halfPrecision = !!i2291[1]
  i2290.useSimplification = !!i2291[2]
  i2290.useUInt32IndexFormat = !!i2291[3]
  i2290.vertexCount = i2291[4]
  i2290.aabb = i2291[5]
  var i2293 = i2291[6]
  var i2292 = []
  for(var i = 0; i < i2293.length; i += 1) {
    i2292.push( !!i2293[i + 0] );
  }
  i2290.streams = i2292
  i2290.vertices = i2291[7]
  var i2295 = i2291[8]
  var i2294 = []
  for(var i = 0; i < i2295.length; i += 1) {
    i2294.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2295[i + 0]) );
  }
  i2290.subMeshes = i2294
  var i2297 = i2291[9]
  var i2296 = []
  for(var i = 0; i < i2297.length; i += 16) {
    i2296.push( new pc.Mat4().setData(i2297[i + 0], i2297[i + 1], i2297[i + 2], i2297[i + 3],  i2297[i + 4], i2297[i + 5], i2297[i + 6], i2297[i + 7],  i2297[i + 8], i2297[i + 9], i2297[i + 10], i2297[i + 11],  i2297[i + 12], i2297[i + 13], i2297[i + 14], i2297[i + 15]) );
  }
  i2290.bindposes = i2296
  var i2299 = i2291[10]
  var i2298 = []
  for(var i = 0; i < i2299.length; i += 1) {
    i2298.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2299[i + 0]) );
  }
  i2290.blendShapes = i2298
  return i2290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2305 = data
  i2304.triangles = i2305[0]
  return i2304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2311 = data
  i2310.name = i2311[0]
  var i2313 = i2311[1]
  var i2312 = []
  for(var i = 0; i < i2313.length; i += 1) {
    i2312.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2313[i + 0]) );
  }
  i2310.frames = i2312
  return i2310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animation"] = function (request, data, root) {
  var i2314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animation' )
  var i2315 = data
  i2314.playAutomatically = !!i2315[0]
  request.r(i2315[1], i2315[2], 0, i2314, 'clip')
  var i2317 = i2315[3]
  var i2316 = []
  for(var i = 0; i < i2317.length; i += 2) {
  request.r(i2317[i + 0], i2317[i + 1], 2, i2316, '')
  }
  i2314.clips = i2316
  i2314.wrapMode = i2315[4]
  i2314.enabled = !!i2315[5]
  return i2314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2321 = data
  request.r(i2321[0], i2321[1], 0, i2320, 'sharedMesh')
  var i2323 = i2321[2]
  var i2322 = []
  for(var i = 0; i < i2323.length; i += 2) {
  request.r(i2323[i + 0], i2323[i + 1], 2, i2322, '')
  }
  i2320.bones = i2322
  i2320.updateWhenOffscreen = !!i2321[3]
  i2320.localBounds = i2321[4]
  request.r(i2321[5], i2321[6], 0, i2320, 'rootBone')
  var i2325 = i2321[7]
  var i2324 = []
  for(var i = 0; i < i2325.length; i += 1) {
    i2324.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2325[i + 0]) );
  }
  i2320.blendShapesWeights = i2324
  i2320.enabled = !!i2321[8]
  request.r(i2321[9], i2321[10], 0, i2320, 'sharedMaterial')
  var i2327 = i2321[11]
  var i2326 = []
  for(var i = 0; i < i2327.length; i += 2) {
  request.r(i2327[i + 0], i2327[i + 1], 2, i2326, '')
  }
  i2320.sharedMaterials = i2326
  i2320.receiveShadows = !!i2321[12]
  i2320.shadowCastingMode = i2321[13]
  i2320.sortingLayerID = i2321[14]
  i2320.sortingOrder = i2321[15]
  i2320.lightmapIndex = i2321[16]
  i2320.lightmapSceneIndex = i2321[17]
  i2320.lightmapScaleOffset = new pc.Vec4( i2321[18], i2321[19], i2321[20], i2321[21] )
  i2320.lightProbeUsage = i2321[22]
  i2320.reflectionProbeUsage = i2321[23]
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2333 = data
  i2332.weight = i2333[0]
  return i2332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset"] = function (request, data, root) {
  var i2334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset' )
  var i2335 = data
  i2334.AdditionalLightsRenderingMode = i2335[0]
  i2334.LightRenderingMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode', i2335[1], i2334.LightRenderingMode)
  i2334.MainLightRenderingModeValue = i2335[2]
  i2334.SupportsMainLightShadows = !!i2335[3]
  i2334.MixedLightingSupported = !!i2335[4]
  i2334.MainLightShadowmapResolutionValue = i2335[5]
  i2334.SupportsSoftShadows = !!i2335[6]
  i2334.SoftShadowQualityValue = i2335[7]
  i2334.ShadowDistance = i2335[8]
  i2334.ShadowCascadeCount = i2335[9]
  i2334.Cascade2Split = i2335[10]
  i2334.Cascade3Split = new pc.Vec2( i2335[11], i2335[12] )
  i2334.Cascade4Split = new pc.Vec3( i2335[13], i2335[14], i2335[15] )
  i2334.CascadeBorder = i2335[16]
  i2334.ShadowDepthBias = i2335[17]
  i2334.ShadowNormalBias = i2335[18]
  i2334.RequireDepthTexture = !!i2335[19]
  i2334.RequireOpaqueTexture = !!i2335[20]
  i2334.scriptableRendererData = request.d('Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData', i2335[21], i2334.scriptableRendererData)
  return i2334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode"] = function (request, data, root) {
  var i2336 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode' )
  var i2337 = data
  i2336.Disabled = i2337[0]
  i2336.PerVertex = i2337[1]
  i2336.PerPixel = i2337[2]
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData"] = function (request, data, root) {
  var i2338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData' )
  var i2339 = data
  i2338.opaqueLayerMask = i2339[0]
  i2338.transparentLayerMask = i2339[1]
  var i2341 = i2339[2]
  var i2340 = []
  for(var i = 0; i < i2341.length; i += 1) {
    i2340.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects', i2341[i + 0]) );
  }
  i2338.RenderObjectsFeatures = i2340
  i2338.name = i2339[3]
  return i2338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects"] = function (request, data, root) {
  var i2344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects' )
  var i2345 = data
  i2344.settings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings', i2345[0], i2344.settings)
  i2344.name = i2345[1]
  i2344.typeName = i2345[2]
  return i2344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2347 = data
  var i2349 = i2347[0]
  var i2348 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2349.length; i += 1) {
    i2348.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2349[i + 0]));
  }
  i2346.ShaderCompilationErrors = i2348
  i2346.name = i2347[1]
  i2346.guid = i2347[2]
  var i2351 = i2347[3]
  var i2350 = []
  for(var i = 0; i < i2351.length; i += 1) {
    i2350.push( i2351[i + 0] );
  }
  i2346.shaderDefinedKeywords = i2350
  var i2353 = i2347[4]
  var i2352 = []
  for(var i = 0; i < i2353.length; i += 1) {
    i2352.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2353[i + 0]) );
  }
  i2346.passes = i2352
  var i2355 = i2347[5]
  var i2354 = []
  for(var i = 0; i < i2355.length; i += 1) {
    i2354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2355[i + 0]) );
  }
  i2346.usePasses = i2354
  var i2357 = i2347[6]
  var i2356 = []
  for(var i = 0; i < i2357.length; i += 1) {
    i2356.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2357[i + 0]) );
  }
  i2346.defaultParameterValues = i2356
  request.r(i2347[7], i2347[8], 0, i2346, 'unityFallbackShader')
  i2346.readDepth = !!i2347[9]
  i2346.hasDepthOnlyPass = !!i2347[10]
  i2346.isCreatedByShaderGraph = !!i2347[11]
  i2346.disableBatching = !!i2347[12]
  i2346.compiled = !!i2347[13]
  return i2346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2361 = data
  i2360.shaderName = i2361[0]
  i2360.errorMessage = i2361[1]
  return i2360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2366 = root || new pc.UnityShaderPass()
  var i2367 = data
  i2366.id = i2367[0]
  i2366.subShaderIndex = i2367[1]
  i2366.name = i2367[2]
  i2366.passType = i2367[3]
  i2366.grabPassTextureName = i2367[4]
  i2366.usePass = !!i2367[5]
  i2366.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[6], i2366.zTest)
  i2366.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[7], i2366.zWrite)
  i2366.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[8], i2366.culling)
  i2366.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2367[9], i2366.blending)
  i2366.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2367[10], i2366.alphaBlending)
  i2366.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[11], i2366.colorWriteMask)
  i2366.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[12], i2366.offsetUnits)
  i2366.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[13], i2366.offsetFactor)
  i2366.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[14], i2366.stencilRef)
  i2366.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[15], i2366.stencilReadMask)
  i2366.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2367[16], i2366.stencilWriteMask)
  i2366.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2367[17], i2366.stencilOp)
  i2366.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2367[18], i2366.stencilOpFront)
  i2366.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2367[19], i2366.stencilOpBack)
  var i2369 = i2367[20]
  var i2368 = []
  for(var i = 0; i < i2369.length; i += 1) {
    i2368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2369[i + 0]) );
  }
  i2366.tags = i2368
  var i2371 = i2367[21]
  var i2370 = []
  for(var i = 0; i < i2371.length; i += 1) {
    i2370.push( i2371[i + 0] );
  }
  i2366.passDefinedKeywords = i2370
  var i2373 = i2367[22]
  var i2372 = []
  for(var i = 0; i < i2373.length; i += 1) {
    i2372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2373[i + 0]) );
  }
  i2366.passDefinedKeywordGroups = i2372
  var i2375 = i2367[23]
  var i2374 = []
  for(var i = 0; i < i2375.length; i += 1) {
    i2374.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2375[i + 0]) );
  }
  i2366.variants = i2374
  var i2377 = i2367[24]
  var i2376 = []
  for(var i = 0; i < i2377.length; i += 1) {
    i2376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2377[i + 0]) );
  }
  i2366.excludedVariants = i2376
  i2366.hasDepthReader = !!i2367[25]
  return i2366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2379 = data
  i2378.val = i2379[0]
  i2378.name = i2379[1]
  return i2378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2381 = data
  i2380.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2381[0], i2380.src)
  i2380.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2381[1], i2380.dst)
  i2380.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2381[2], i2380.op)
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2383 = data
  i2382.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2383[0], i2382.pass)
  i2382.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2383[1], i2382.fail)
  i2382.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2383[2], i2382.zFail)
  i2382.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2383[3], i2382.comp)
  return i2382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2387 = data
  i2386.name = i2387[0]
  i2386.value = i2387[1]
  return i2386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2391 = data
  var i2393 = i2391[0]
  var i2392 = []
  for(var i = 0; i < i2393.length; i += 1) {
    i2392.push( i2393[i + 0] );
  }
  i2390.keywords = i2392
  i2390.hasDiscard = !!i2391[1]
  return i2390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2397 = data
  i2396.passId = i2397[0]
  i2396.subShaderIndex = i2397[1]
  var i2399 = i2397[2]
  var i2398 = []
  for(var i = 0; i < i2399.length; i += 1) {
    i2398.push( i2399[i + 0] );
  }
  i2396.keywords = i2398
  i2396.vertexProgram = i2397[3]
  i2396.fragmentProgram = i2397[4]
  i2396.exportedForWebGl2 = !!i2397[5]
  i2396.readDepth = !!i2397[6]
  return i2396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2403 = data
  request.r(i2403[0], i2403[1], 0, i2402, 'shader')
  i2402.pass = i2403[2]
  return i2402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2407 = data
  i2406.name = i2407[0]
  i2406.type = i2407[1]
  i2406.value = new pc.Vec4( i2407[2], i2407[3], i2407[4], i2407[5] )
  i2406.textureValue = i2407[6]
  i2406.shaderPropertyFlag = i2407[7]
  return i2406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2409 = data
  i2408.name = i2409[0]
  request.r(i2409[1], i2409[2], 0, i2408, 'texture')
  i2408.aabb = i2409[3]
  i2408.vertices = i2409[4]
  i2408.triangles = i2409[5]
  i2408.textureRect = UnityEngine.Rect.MinMaxRect(i2409[6], i2409[7], i2409[8], i2409[9])
  i2408.packedRect = UnityEngine.Rect.MinMaxRect(i2409[10], i2409[11], i2409[12], i2409[13])
  i2408.border = new pc.Vec4( i2409[14], i2409[15], i2409[16], i2409[17] )
  i2408.transparency = i2409[18]
  i2408.bounds = i2409[19]
  i2408.pixelsPerUnit = i2409[20]
  i2408.textureWidth = i2409[21]
  i2408.textureHeight = i2409[22]
  i2408.nativeSize = new pc.Vec2( i2409[23], i2409[24] )
  i2408.pivot = new pc.Vec2( i2409[25], i2409[26] )
  i2408.textureRectOffset = new pc.Vec2( i2409[27], i2409[28] )
  return i2408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2411 = data
  i2410.name = i2411[0]
  return i2410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2413 = data
  i2412.name = i2413[0]
  i2412.wrapMode = i2413[1]
  i2412.isLooping = !!i2413[2]
  i2412.length = i2413[3]
  var i2415 = i2413[4]
  var i2414 = []
  for(var i = 0; i < i2415.length; i += 1) {
    i2414.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2415[i + 0]) );
  }
  i2412.curves = i2414
  var i2417 = i2413[5]
  var i2416 = []
  for(var i = 0; i < i2417.length; i += 1) {
    i2416.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2417[i + 0]) );
  }
  i2412.events = i2416
  i2412.halfPrecision = !!i2413[6]
  i2412._frameRate = i2413[7]
  i2412.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2413[8], i2412.localBounds)
  i2412.hasMuscleCurves = !!i2413[9]
  var i2419 = i2413[10]
  var i2418 = []
  for(var i = 0; i < i2419.length; i += 1) {
    i2418.push( i2419[i + 0] );
  }
  i2412.clipMuscleConstant = i2418
  i2412.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2413[11], i2412.clipBindingConstant)
  return i2412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2423 = data
  i2422.path = i2423[0]
  i2422.hash = i2423[1]
  i2422.componentType = i2423[2]
  i2422.property = i2423[3]
  i2422.keys = i2423[4]
  var i2425 = i2423[5]
  var i2424 = []
  for(var i = 0; i < i2425.length; i += 1) {
    i2424.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2425[i + 0]) );
  }
  i2422.objectReferenceKeys = i2424
  return i2422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2429 = data
  i2428.time = i2429[0]
  request.r(i2429[1], i2429[2], 0, i2428, 'value')
  return i2428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2433 = data
  i2432.functionName = i2433[0]
  i2432.floatParameter = i2433[1]
  i2432.intParameter = i2433[2]
  i2432.stringParameter = i2433[3]
  request.r(i2433[4], i2433[5], 0, i2432, 'objectReferenceParameter')
  i2432.time = i2433[6]
  return i2432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2435 = data
  i2434.center = new pc.Vec3( i2435[0], i2435[1], i2435[2] )
  i2434.extends = new pc.Vec3( i2435[3], i2435[4], i2435[5] )
  return i2434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2439 = data
  var i2441 = i2439[0]
  var i2440 = []
  for(var i = 0; i < i2441.length; i += 1) {
    i2440.push( i2441[i + 0] );
  }
  i2438.genericBindings = i2440
  var i2443 = i2439[1]
  var i2442 = []
  for(var i = 0; i < i2443.length; i += 1) {
    i2442.push( i2443[i + 0] );
  }
  i2438.pptrCurveMapping = i2442
  return i2438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2445 = data
  i2444.name = i2445[0]
  i2444.ascent = i2445[1]
  i2444.originalLineHeight = i2445[2]
  i2444.fontSize = i2445[3]
  var i2447 = i2445[4]
  var i2446 = []
  for(var i = 0; i < i2447.length; i += 1) {
    i2446.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2447[i + 0]) );
  }
  i2444.characterInfo = i2446
  request.r(i2445[5], i2445[6], 0, i2444, 'texture')
  i2444.originalFontSize = i2445[7]
  return i2444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2451 = data
  i2450.index = i2451[0]
  i2450.advance = i2451[1]
  i2450.bearing = i2451[2]
  i2450.glyphWidth = i2451[3]
  i2450.glyphHeight = i2451[4]
  i2450.minX = i2451[5]
  i2450.maxX = i2451[6]
  i2450.minY = i2451[7]
  i2450.maxY = i2451[8]
  i2450.uvBottomLeftX = i2451[9]
  i2450.uvBottomLeftY = i2451[10]
  i2450.uvBottomRightX = i2451[11]
  i2450.uvBottomRightY = i2451[12]
  i2450.uvTopLeftX = i2451[13]
  i2450.uvTopLeftY = i2451[14]
  i2450.uvTopRightX = i2451[15]
  i2450.uvTopRightY = i2451[16]
  return i2450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2453 = data
  i2452.name = i2453[0]
  i2452.bytes64 = i2453[1]
  i2452.data = i2453[2]
  return i2452
}

Deserializers["UnityEngine.Rendering.VolumeProfile"] = function (request, data, root) {
  var i2454 = root || request.c( 'UnityEngine.Rendering.VolumeProfile' )
  var i2455 = data
  var i2457 = i2455[0]
  var i2456 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.VolumeComponent')))
  for(var i = 0; i < i2457.length; i += 2) {
  request.r(i2457[i + 0], i2457[i + 1], 1, i2456, '')
  }
  i2454.components = i2456
  return i2454
}

Deserializers["UnityEngine.Rendering.Universal.Bloom"] = function (request, data, root) {
  var i2460 = root || request.c( 'UnityEngine.Rendering.Universal.Bloom' )
  var i2461 = data
  i2460.skipIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i2461[0], i2460.skipIterations)
  i2460.threshold = request.d('UnityEngine.Rendering.MinFloatParameter', i2461[1], i2460.threshold)
  i2460.intensity = request.d('UnityEngine.Rendering.MinFloatParameter', i2461[2], i2460.intensity)
  i2460.scatter = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2461[3], i2460.scatter)
  i2460.clamp = request.d('UnityEngine.Rendering.MinFloatParameter', i2461[4], i2460.clamp)
  i2460.tint = request.d('UnityEngine.Rendering.ColorParameter', i2461[5], i2460.tint)
  i2460.highQualityFiltering = request.d('UnityEngine.Rendering.BoolParameter', i2461[6], i2460.highQualityFiltering)
  i2460.downscale = request.d('UnityEngine.Rendering.Universal.DownscaleParameter', i2461[7], i2460.downscale)
  i2460.maxIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i2461[8], i2460.maxIterations)
  i2460.dirtTexture = request.d('UnityEngine.Rendering.TextureParameter', i2461[9], i2460.dirtTexture)
  i2460.dirtIntensity = request.d('UnityEngine.Rendering.MinFloatParameter', i2461[10], i2460.dirtIntensity)
  i2460.active = !!i2461[11]
  return i2460
}

Deserializers["UnityEngine.Rendering.ClampedIntParameter"] = function (request, data, root) {
  var i2462 = root || request.c( 'UnityEngine.Rendering.ClampedIntParameter' )
  var i2463 = data
  i2462.m_Value = i2463[0]
  i2462.m_OverrideState = !!i2463[1]
  return i2462
}

Deserializers["UnityEngine.Rendering.MinFloatParameter"] = function (request, data, root) {
  var i2464 = root || request.c( 'UnityEngine.Rendering.MinFloatParameter' )
  var i2465 = data
  i2464.m_Value = i2465[0]
  i2464.m_OverrideState = !!i2465[1]
  return i2464
}

Deserializers["UnityEngine.Rendering.ClampedFloatParameter"] = function (request, data, root) {
  var i2466 = root || request.c( 'UnityEngine.Rendering.ClampedFloatParameter' )
  var i2467 = data
  i2466.m_Value = i2467[0]
  i2466.m_OverrideState = !!i2467[1]
  return i2466
}

Deserializers["UnityEngine.Rendering.ColorParameter"] = function (request, data, root) {
  var i2468 = root || request.c( 'UnityEngine.Rendering.ColorParameter' )
  var i2469 = data
  i2468.m_Value = new pc.Color(i2469[0], i2469[1], i2469[2], i2469[3])
  i2468.m_OverrideState = !!i2469[4]
  return i2468
}

Deserializers["UnityEngine.Rendering.BoolParameter"] = function (request, data, root) {
  var i2470 = root || request.c( 'UnityEngine.Rendering.BoolParameter' )
  var i2471 = data
  i2470.m_Value = !!i2471[0]
  i2470.m_OverrideState = !!i2471[1]
  return i2470
}

Deserializers["UnityEngine.Rendering.Universal.DownscaleParameter"] = function (request, data, root) {
  var i2472 = root || request.c( 'UnityEngine.Rendering.Universal.DownscaleParameter' )
  var i2473 = data
  i2472.m_Value = i2473[0]
  i2472.m_OverrideState = !!i2473[1]
  return i2472
}

Deserializers["UnityEngine.Rendering.TextureParameter"] = function (request, data, root) {
  var i2474 = root || request.c( 'UnityEngine.Rendering.TextureParameter' )
  var i2475 = data
  i2474.dimension = i2475[0]
  request.r(i2475[1], i2475[2], 0, i2474, 'm_Value')
  i2474.m_OverrideState = !!i2475[3]
  return i2474
}

Deserializers["UnityEngine.Rendering.Universal.Tonemapping"] = function (request, data, root) {
  var i2476 = root || request.c( 'UnityEngine.Rendering.Universal.Tonemapping' )
  var i2477 = data
  i2476.mode = request.d('UnityEngine.Rendering.Universal.TonemappingModeParameter', i2477[0], i2476.mode)
  i2476.neutralHDRRangeReductionMode = request.d('UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter', i2477[1], i2476.neutralHDRRangeReductionMode)
  i2476.acesPreset = request.d('UnityEngine.Rendering.Universal.HDRACESPresetParameter', i2477[2], i2476.acesPreset)
  i2476.hueShiftAmount = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2477[3], i2476.hueShiftAmount)
  i2476.detectPaperWhite = request.d('UnityEngine.Rendering.BoolParameter', i2477[4], i2476.detectPaperWhite)
  i2476.paperWhite = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2477[5], i2476.paperWhite)
  i2476.detectBrightnessLimits = request.d('UnityEngine.Rendering.BoolParameter', i2477[6], i2476.detectBrightnessLimits)
  i2476.minNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2477[7], i2476.minNits)
  i2476.maxNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2477[8], i2476.maxNits)
  i2476.active = !!i2477[9]
  return i2476
}

Deserializers["UnityEngine.Rendering.Universal.TonemappingModeParameter"] = function (request, data, root) {
  var i2478 = root || request.c( 'UnityEngine.Rendering.Universal.TonemappingModeParameter' )
  var i2479 = data
  i2478.m_Value = i2479[0]
  i2478.m_OverrideState = !!i2479[1]
  return i2478
}

Deserializers["UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter"] = function (request, data, root) {
  var i2480 = root || request.c( 'UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter' )
  var i2481 = data
  i2480.m_Value = i2481[0]
  i2480.m_OverrideState = !!i2481[1]
  return i2480
}

Deserializers["UnityEngine.Rendering.Universal.HDRACESPresetParameter"] = function (request, data, root) {
  var i2482 = root || request.c( 'UnityEngine.Rendering.Universal.HDRACESPresetParameter' )
  var i2483 = data
  i2482.m_Value = i2483[0]
  i2482.m_OverrideState = !!i2483[1]
  return i2482
}

Deserializers["UnityEngine.Rendering.Universal.ColorAdjustments"] = function (request, data, root) {
  var i2484 = root || request.c( 'UnityEngine.Rendering.Universal.ColorAdjustments' )
  var i2485 = data
  i2484.postExposure = request.d('UnityEngine.Rendering.FloatParameter', i2485[0], i2484.postExposure)
  i2484.contrast = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2485[1], i2484.contrast)
  i2484.colorFilter = request.d('UnityEngine.Rendering.ColorParameter', i2485[2], i2484.colorFilter)
  i2484.hueShift = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2485[3], i2484.hueShift)
  i2484.saturation = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2485[4], i2484.saturation)
  i2484.active = !!i2485[5]
  return i2484
}

Deserializers["UnityEngine.Rendering.FloatParameter"] = function (request, data, root) {
  var i2486 = root || request.c( 'UnityEngine.Rendering.FloatParameter' )
  var i2487 = data
  i2486.m_Value = i2487[0]
  i2486.m_OverrideState = !!i2487[1]
  return i2486
}

Deserializers["UnityEngine.Rendering.Universal.Vignette"] = function (request, data, root) {
  var i2488 = root || request.c( 'UnityEngine.Rendering.Universal.Vignette' )
  var i2489 = data
  i2488.color = request.d('UnityEngine.Rendering.ColorParameter', i2489[0], i2488.color)
  i2488.center = request.d('UnityEngine.Rendering.Vector2Parameter', i2489[1], i2488.center)
  i2488.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2489[2], i2488.intensity)
  i2488.smoothness = request.d('UnityEngine.Rendering.ClampedFloatParameter', i2489[3], i2488.smoothness)
  i2488.rounded = request.d('UnityEngine.Rendering.BoolParameter', i2489[4], i2488.rounded)
  i2488.active = !!i2489[5]
  return i2488
}

Deserializers["UnityEngine.Rendering.Vector2Parameter"] = function (request, data, root) {
  var i2490 = root || request.c( 'UnityEngine.Rendering.Vector2Parameter' )
  var i2491 = data
  i2490.m_Value = new pc.Vec2( i2491[0], i2491[1] )
  i2490.m_OverrideState = !!i2491[2]
  return i2490
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2492 = root || request.c( 'TMPro.TMP_Settings' )
  var i2493 = data
  i2492.assetVersion = i2493[0]
  i2492.m_TextWrappingMode = i2493[1]
  i2492.m_enableKerning = !!i2493[2]
  var i2495 = i2493[3]
  var i2494 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2495.length; i += 1) {
    i2494.add(i2495[i + 0]);
  }
  i2492.m_ActiveFontFeatures = i2494
  i2492.m_enableExtraPadding = !!i2493[4]
  i2492.m_enableTintAllSprites = !!i2493[5]
  i2492.m_enableParseEscapeCharacters = !!i2493[6]
  i2492.m_EnableRaycastTarget = !!i2493[7]
  i2492.m_GetFontFeaturesAtRuntime = !!i2493[8]
  i2492.m_missingGlyphCharacter = i2493[9]
  i2492.m_ClearDynamicDataOnBuild = !!i2493[10]
  i2492.m_warningsDisabled = !!i2493[11]
  request.r(i2493[12], i2493[13], 0, i2492, 'm_defaultFontAsset')
  i2492.m_defaultFontAssetPath = i2493[14]
  i2492.m_defaultFontSize = i2493[15]
  i2492.m_defaultAutoSizeMinRatio = i2493[16]
  i2492.m_defaultAutoSizeMaxRatio = i2493[17]
  i2492.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2493[18], i2493[19] )
  i2492.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2493[20], i2493[21] )
  i2492.m_autoSizeTextContainer = !!i2493[22]
  i2492.m_IsTextObjectScaleStatic = !!i2493[23]
  var i2497 = i2493[24]
  var i2496 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2497.length; i += 2) {
  request.r(i2497[i + 0], i2497[i + 1], 1, i2496, '')
  }
  i2492.m_fallbackFontAssets = i2496
  i2492.m_matchMaterialPreset = !!i2493[25]
  i2492.m_HideSubTextObjects = !!i2493[26]
  request.r(i2493[27], i2493[28], 0, i2492, 'm_defaultSpriteAsset')
  i2492.m_defaultSpriteAssetPath = i2493[29]
  i2492.m_enableEmojiSupport = !!i2493[30]
  i2492.m_MissingCharacterSpriteUnicode = i2493[31]
  var i2499 = i2493[32]
  var i2498 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2499.length; i += 2) {
  request.r(i2499[i + 0], i2499[i + 1], 1, i2498, '')
  }
  i2492.m_EmojiFallbackTextAssets = i2498
  i2492.m_defaultColorGradientPresetsPath = i2493[33]
  request.r(i2493[34], i2493[35], 0, i2492, 'm_defaultStyleSheet')
  i2492.m_StyleSheetsResourcePath = i2493[36]
  request.r(i2493[37], i2493[38], 0, i2492, 'm_leadingCharacters')
  request.r(i2493[39], i2493[40], 0, i2492, 'm_followingCharacters')
  i2492.m_UseModernHangulLineBreakingRules = !!i2493[41]
  return i2492
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2506 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2507 = data
  i2506.normalStyle = i2507[0]
  i2506.normalSpacingOffset = i2507[1]
  i2506.boldStyle = i2507[2]
  i2506.boldSpacing = i2507[3]
  i2506.italicStyle = i2507[4]
  i2506.tabSize = i2507[5]
  request.r(i2507[6], i2507[7], 0, i2506, 'atlas')
  i2506.m_SourceFontFileGUID = i2507[8]
  i2506.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2507[9], i2506.m_CreationSettings)
  request.r(i2507[10], i2507[11], 0, i2506, 'm_SourceFontFile')
  i2506.m_SourceFontFilePath = i2507[12]
  i2506.m_AtlasPopulationMode = i2507[13]
  i2506.InternalDynamicOS = !!i2507[14]
  var i2509 = i2507[15]
  var i2508 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2509.length; i += 1) {
    i2508.add(request.d('UnityEngine.TextCore.Glyph', i2509[i + 0]));
  }
  i2506.m_GlyphTable = i2508
  var i2511 = i2507[16]
  var i2510 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2511.length; i += 1) {
    i2510.add(request.d('TMPro.TMP_Character', i2511[i + 0]));
  }
  i2506.m_CharacterTable = i2510
  var i2513 = i2507[17]
  var i2512 = []
  for(var i = 0; i < i2513.length; i += 2) {
  request.r(i2513[i + 0], i2513[i + 1], 2, i2512, '')
  }
  i2506.m_AtlasTextures = i2512
  i2506.m_AtlasTextureIndex = i2507[18]
  i2506.m_IsMultiAtlasTexturesEnabled = !!i2507[19]
  i2506.m_GetFontFeatures = !!i2507[20]
  i2506.m_ClearDynamicDataOnBuild = !!i2507[21]
  i2506.m_AtlasWidth = i2507[22]
  i2506.m_AtlasHeight = i2507[23]
  i2506.m_AtlasPadding = i2507[24]
  i2506.m_AtlasRenderMode = i2507[25]
  var i2515 = i2507[26]
  var i2514 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2515.length; i += 1) {
    i2514.add(request.d('UnityEngine.TextCore.GlyphRect', i2515[i + 0]));
  }
  i2506.m_UsedGlyphRects = i2514
  var i2517 = i2507[27]
  var i2516 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2517.length; i += 1) {
    i2516.add(request.d('UnityEngine.TextCore.GlyphRect', i2517[i + 0]));
  }
  i2506.m_FreeGlyphRects = i2516
  i2506.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2507[28], i2506.m_FontFeatureTable)
  i2506.m_ShouldReimportFontFeatures = !!i2507[29]
  var i2519 = i2507[30]
  var i2518 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2519.length; i += 2) {
  request.r(i2519[i + 0], i2519[i + 1], 1, i2518, '')
  }
  i2506.m_FallbackFontAssetTable = i2518
  var i2521 = i2507[31]
  var i2520 = []
  for(var i = 0; i < i2521.length; i += 1) {
    i2520.push( request.d('TMPro.TMP_FontWeightPair', i2521[i + 0]) );
  }
  i2506.m_FontWeightTable = i2520
  var i2523 = i2507[32]
  var i2522 = []
  for(var i = 0; i < i2523.length; i += 1) {
    i2522.push( request.d('TMPro.TMP_FontWeightPair', i2523[i + 0]) );
  }
  i2506.fontWeights = i2522
  i2506.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2507[33], i2506.m_fontInfo)
  var i2525 = i2507[34]
  var i2524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2525.length; i += 1) {
    i2524.add(request.d('TMPro.TMP_Glyph', i2525[i + 0]));
  }
  i2506.m_glyphInfoList = i2524
  i2506.m_KerningTable = request.d('TMPro.KerningTable', i2507[35], i2506.m_KerningTable)
  var i2527 = i2507[36]
  var i2526 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2527.length; i += 2) {
  request.r(i2527[i + 0], i2527[i + 1], 1, i2526, '')
  }
  i2506.fallbackFontAssets = i2526
  i2506.m_Version = i2507[37]
  i2506.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2507[38], i2506.m_FaceInfo)
  request.r(i2507[39], i2507[40], 0, i2506, 'm_Material')
  return i2506
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2528 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2529 = data
  i2528.sourceFontFileName = i2529[0]
  i2528.sourceFontFileGUID = i2529[1]
  i2528.faceIndex = i2529[2]
  i2528.pointSizeSamplingMode = i2529[3]
  i2528.pointSize = i2529[4]
  i2528.padding = i2529[5]
  i2528.paddingMode = i2529[6]
  i2528.packingMode = i2529[7]
  i2528.atlasWidth = i2529[8]
  i2528.atlasHeight = i2529[9]
  i2528.characterSetSelectionMode = i2529[10]
  i2528.characterSequence = i2529[11]
  i2528.referencedFontAssetGUID = i2529[12]
  i2528.referencedTextAssetGUID = i2529[13]
  i2528.fontStyle = i2529[14]
  i2528.fontStyleModifier = i2529[15]
  i2528.renderMode = i2529[16]
  i2528.includeFontFeatures = !!i2529[17]
  return i2528
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2532 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2533 = data
  i2532.m_Index = i2533[0]
  i2532.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2533[1], i2532.m_Metrics)
  i2532.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2533[2], i2532.m_GlyphRect)
  i2532.m_Scale = i2533[3]
  i2532.m_AtlasIndex = i2533[4]
  i2532.m_ClassDefinitionType = i2533[5]
  return i2532
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2534 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2535 = data
  i2534.m_Width = i2535[0]
  i2534.m_Height = i2535[1]
  i2534.m_HorizontalBearingX = i2535[2]
  i2534.m_HorizontalBearingY = i2535[3]
  i2534.m_HorizontalAdvance = i2535[4]
  return i2534
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2536 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2537 = data
  i2536.m_X = i2537[0]
  i2536.m_Y = i2537[1]
  i2536.m_Width = i2537[2]
  i2536.m_Height = i2537[3]
  return i2536
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2540 = root || request.c( 'TMPro.TMP_Character' )
  var i2541 = data
  i2540.m_ElementType = i2541[0]
  i2540.m_Unicode = i2541[1]
  i2540.m_GlyphIndex = i2541[2]
  i2540.m_Scale = i2541[3]
  return i2540
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2546 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2547 = data
  var i2549 = i2547[0]
  var i2548 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2549.length; i += 1) {
    i2548.add(request.d('TMPro.MultipleSubstitutionRecord', i2549[i + 0]));
  }
  i2546.m_MultipleSubstitutionRecords = i2548
  var i2551 = i2547[1]
  var i2550 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2551.length; i += 1) {
    i2550.add(request.d('TMPro.LigatureSubstitutionRecord', i2551[i + 0]));
  }
  i2546.m_LigatureSubstitutionRecords = i2550
  var i2553 = i2547[2]
  var i2552 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2553.length; i += 1) {
    i2552.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2553[i + 0]));
  }
  i2546.m_GlyphPairAdjustmentRecords = i2552
  var i2555 = i2547[3]
  var i2554 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2555.length; i += 1) {
    i2554.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2555[i + 0]));
  }
  i2546.m_MarkToBaseAdjustmentRecords = i2554
  var i2557 = i2547[4]
  var i2556 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2557.length; i += 1) {
    i2556.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2557[i + 0]));
  }
  i2546.m_MarkToMarkAdjustmentRecords = i2556
  return i2546
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2560 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2561 = data
  i2560.m_TargetGlyphID = i2561[0]
  i2560.m_SubstituteGlyphIDs = i2561[1]
  return i2560
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2564 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2565 = data
  i2564.m_ComponentGlyphIDs = i2565[0]
  i2564.m_LigatureGlyphID = i2565[1]
  return i2564
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2568 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2569 = data
  i2568.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2569[0], i2568.m_FirstAdjustmentRecord)
  i2568.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2569[1], i2568.m_SecondAdjustmentRecord)
  i2568.m_FeatureLookupFlags = i2569[2]
  return i2568
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2572 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2573 = data
  i2572.m_BaseGlyphID = i2573[0]
  i2572.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2573[1], i2572.m_BaseGlyphAnchorPoint)
  i2572.m_MarkGlyphID = i2573[2]
  i2572.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2573[3], i2572.m_MarkPositionAdjustment)
  return i2572
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2576 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2577 = data
  i2576.m_BaseMarkGlyphID = i2577[0]
  i2576.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2577[1], i2576.m_BaseMarkGlyphAnchorPoint)
  i2576.m_CombiningMarkGlyphID = i2577[2]
  i2576.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2577[3], i2576.m_CombiningMarkPositionAdjustment)
  return i2576
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2580 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2581 = data
  request.r(i2581[0], i2581[1], 0, i2580, 'regularTypeface')
  request.r(i2581[2], i2581[3], 0, i2580, 'italicTypeface')
  return i2580
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2582 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2583 = data
  i2582.Name = i2583[0]
  i2582.PointSize = i2583[1]
  i2582.Scale = i2583[2]
  i2582.CharacterCount = i2583[3]
  i2582.LineHeight = i2583[4]
  i2582.Baseline = i2583[5]
  i2582.Ascender = i2583[6]
  i2582.CapHeight = i2583[7]
  i2582.Descender = i2583[8]
  i2582.CenterLine = i2583[9]
  i2582.SuperscriptOffset = i2583[10]
  i2582.SubscriptOffset = i2583[11]
  i2582.SubSize = i2583[12]
  i2582.Underline = i2583[13]
  i2582.UnderlineThickness = i2583[14]
  i2582.strikethrough = i2583[15]
  i2582.strikethroughThickness = i2583[16]
  i2582.TabWidth = i2583[17]
  i2582.Padding = i2583[18]
  i2582.AtlasWidth = i2583[19]
  i2582.AtlasHeight = i2583[20]
  return i2582
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2586 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2587 = data
  i2586.id = i2587[0]
  i2586.x = i2587[1]
  i2586.y = i2587[2]
  i2586.width = i2587[3]
  i2586.height = i2587[4]
  i2586.xOffset = i2587[5]
  i2586.yOffset = i2587[6]
  i2586.xAdvance = i2587[7]
  i2586.scale = i2587[8]
  return i2586
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2588 = root || request.c( 'TMPro.KerningTable' )
  var i2589 = data
  var i2591 = i2589[0]
  var i2590 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2591.length; i += 1) {
    i2590.add(request.d('TMPro.KerningPair', i2591[i + 0]));
  }
  i2588.kerningPairs = i2590
  return i2588
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2594 = root || request.c( 'TMPro.KerningPair' )
  var i2595 = data
  i2594.xOffset = i2595[0]
  i2594.m_FirstGlyph = i2595[1]
  i2594.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2595[2], i2594.m_FirstGlyphAdjustments)
  i2594.m_SecondGlyph = i2595[3]
  i2594.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2595[4], i2594.m_SecondGlyphAdjustments)
  i2594.m_IgnoreSpacingAdjustments = !!i2595[5]
  return i2594
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2596 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2597 = data
  i2596.m_FaceIndex = i2597[0]
  i2596.m_FamilyName = i2597[1]
  i2596.m_StyleName = i2597[2]
  i2596.m_PointSize = i2597[3]
  i2596.m_Scale = i2597[4]
  i2596.m_UnitsPerEM = i2597[5]
  i2596.m_LineHeight = i2597[6]
  i2596.m_AscentLine = i2597[7]
  i2596.m_CapLine = i2597[8]
  i2596.m_MeanLine = i2597[9]
  i2596.m_Baseline = i2597[10]
  i2596.m_DescentLine = i2597[11]
  i2596.m_SuperscriptOffset = i2597[12]
  i2596.m_SuperscriptSize = i2597[13]
  i2596.m_SubscriptOffset = i2597[14]
  i2596.m_SubscriptSize = i2597[15]
  i2596.m_UnderlineOffset = i2597[16]
  i2596.m_UnderlineThickness = i2597[17]
  i2596.m_StrikethroughOffset = i2597[18]
  i2596.m_StrikethroughThickness = i2597[19]
  i2596.m_TabWidth = i2597[20]
  return i2596
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2598 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2599 = data
  request.r(i2599[0], i2599[1], 0, i2598, 'spriteSheet')
  var i2601 = i2599[2]
  var i2600 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2601.length; i += 1) {
    i2600.add(request.d('TMPro.TMP_Sprite', i2601[i + 0]));
  }
  i2598.spriteInfoList = i2600
  var i2603 = i2599[3]
  var i2602 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2603.length; i += 2) {
  request.r(i2603[i + 0], i2603[i + 1], 1, i2602, '')
  }
  i2598.fallbackSpriteAssets = i2602
  var i2605 = i2599[4]
  var i2604 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2605.length; i += 1) {
    i2604.add(request.d('TMPro.TMP_SpriteCharacter', i2605[i + 0]));
  }
  i2598.m_SpriteCharacterTable = i2604
  var i2607 = i2599[5]
  var i2606 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2607.length; i += 1) {
    i2606.add(request.d('TMPro.TMP_SpriteGlyph', i2607[i + 0]));
  }
  i2598.m_GlyphTable = i2606
  i2598.m_Version = i2599[6]
  i2598.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2599[7], i2598.m_FaceInfo)
  request.r(i2599[8], i2599[9], 0, i2598, 'm_Material')
  return i2598
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2610 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2611 = data
  i2610.name = i2611[0]
  i2610.hashCode = i2611[1]
  i2610.unicode = i2611[2]
  i2610.pivot = new pc.Vec2( i2611[3], i2611[4] )
  request.r(i2611[5], i2611[6], 0, i2610, 'sprite')
  i2610.id = i2611[7]
  i2610.x = i2611[8]
  i2610.y = i2611[9]
  i2610.width = i2611[10]
  i2610.height = i2611[11]
  i2610.xOffset = i2611[12]
  i2610.yOffset = i2611[13]
  i2610.xAdvance = i2611[14]
  i2610.scale = i2611[15]
  return i2610
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2616 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2617 = data
  i2616.m_Name = i2617[0]
  i2616.m_ElementType = i2617[1]
  i2616.m_Unicode = i2617[2]
  i2616.m_GlyphIndex = i2617[3]
  i2616.m_Scale = i2617[4]
  return i2616
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2620 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2621 = data
  request.r(i2621[0], i2621[1], 0, i2620, 'sprite')
  i2620.m_Index = i2621[2]
  i2620.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2621[3], i2620.m_Metrics)
  i2620.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2621[4], i2620.m_GlyphRect)
  i2620.m_Scale = i2621[5]
  i2620.m_AtlasIndex = i2621[6]
  i2620.m_ClassDefinitionType = i2621[7]
  return i2620
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2622 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2623 = data
  var i2625 = i2623[0]
  var i2624 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2625.length; i += 1) {
    i2624.add(request.d('TMPro.TMP_Style', i2625[i + 0]));
  }
  i2622.m_StyleList = i2624
  return i2622
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2628 = root || request.c( 'TMPro.TMP_Style' )
  var i2629 = data
  i2628.m_Name = i2629[0]
  i2628.m_HashCode = i2629[1]
  i2628.m_OpeningDefinition = i2629[2]
  i2628.m_ClosingDefinition = i2629[3]
  i2628.m_OpeningTagArray = i2629[4]
  i2628.m_ClosingTagArray = i2629[5]
  return i2628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2631 = data
  var i2633 = i2631[0]
  var i2632 = []
  for(var i = 0; i < i2633.length; i += 1) {
    i2632.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2633[i + 0]) );
  }
  i2630.files = i2632
  i2630.componentToPrefabIds = i2631[1]
  return i2630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2637 = data
  i2636.path = i2637[0]
  request.r(i2637[1], i2637[2], 0, i2636, 'unityObject')
  return i2636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2639 = data
  var i2641 = i2639[0]
  var i2640 = []
  for(var i = 0; i < i2641.length; i += 1) {
    i2640.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2641[i + 0]) );
  }
  i2638.scriptsExecutionOrder = i2640
  var i2643 = i2639[1]
  var i2642 = []
  for(var i = 0; i < i2643.length; i += 1) {
    i2642.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2643[i + 0]) );
  }
  i2638.sortingLayers = i2642
  var i2645 = i2639[2]
  var i2644 = []
  for(var i = 0; i < i2645.length; i += 1) {
    i2644.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2645[i + 0]) );
  }
  i2638.cullingLayers = i2644
  i2638.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2639[3], i2638.timeSettings)
  i2638.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2639[4], i2638.physicsSettings)
  i2638.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2639[5], i2638.physics2DSettings)
  i2638.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2639[6], i2638.qualitySettings)
  i2638.enableRealtimeShadows = !!i2639[7]
  i2638.enableAutoInstancing = !!i2639[8]
  i2638.enableStaticBatching = !!i2639[9]
  i2638.enableDynamicBatching = !!i2639[10]
  i2638.usePreservativeDynamicBatching = !!i2639[11]
  i2638.lightmapEncodingQuality = i2639[12]
  i2638.desiredColorSpace = i2639[13]
  var i2647 = i2639[14]
  var i2646 = []
  for(var i = 0; i < i2647.length; i += 1) {
    i2646.push( i2647[i + 0] );
  }
  i2638.allTags = i2646
  return i2638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2651 = data
  i2650.name = i2651[0]
  i2650.value = i2651[1]
  return i2650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2655 = data
  i2654.id = i2655[0]
  i2654.name = i2655[1]
  i2654.value = i2655[2]
  return i2654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2659 = data
  i2658.id = i2659[0]
  i2658.name = i2659[1]
  return i2658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2661 = data
  i2660.fixedDeltaTime = i2661[0]
  i2660.maximumDeltaTime = i2661[1]
  i2660.timeScale = i2661[2]
  i2660.maximumParticleTimestep = i2661[3]
  return i2660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2663 = data
  i2662.gravity = new pc.Vec3( i2663[0], i2663[1], i2663[2] )
  i2662.defaultSolverIterations = i2663[3]
  i2662.bounceThreshold = i2663[4]
  i2662.autoSyncTransforms = !!i2663[5]
  i2662.autoSimulation = !!i2663[6]
  var i2665 = i2663[7]
  var i2664 = []
  for(var i = 0; i < i2665.length; i += 1) {
    i2664.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2665[i + 0]) );
  }
  i2662.collisionMatrix = i2664
  return i2662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2669 = data
  i2668.enabled = !!i2669[0]
  i2668.layerId = i2669[1]
  i2668.otherLayerId = i2669[2]
  return i2668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2671 = data
  request.r(i2671[0], i2671[1], 0, i2670, 'material')
  i2670.gravity = new pc.Vec2( i2671[2], i2671[3] )
  i2670.positionIterations = i2671[4]
  i2670.velocityIterations = i2671[5]
  i2670.velocityThreshold = i2671[6]
  i2670.maxLinearCorrection = i2671[7]
  i2670.maxAngularCorrection = i2671[8]
  i2670.maxTranslationSpeed = i2671[9]
  i2670.maxRotationSpeed = i2671[10]
  i2670.baumgarteScale = i2671[11]
  i2670.baumgarteTOIScale = i2671[12]
  i2670.timeToSleep = i2671[13]
  i2670.linearSleepTolerance = i2671[14]
  i2670.angularSleepTolerance = i2671[15]
  i2670.defaultContactOffset = i2671[16]
  i2670.autoSimulation = !!i2671[17]
  i2670.queriesHitTriggers = !!i2671[18]
  i2670.queriesStartInColliders = !!i2671[19]
  i2670.callbacksOnDisable = !!i2671[20]
  i2670.reuseCollisionCallbacks = !!i2671[21]
  i2670.autoSyncTransforms = !!i2671[22]
  var i2673 = i2671[23]
  var i2672 = []
  for(var i = 0; i < i2673.length; i += 1) {
    i2672.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2673[i + 0]) );
  }
  i2670.collisionMatrix = i2672
  return i2670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2677 = data
  i2676.enabled = !!i2677[0]
  i2676.layerId = i2677[1]
  i2676.otherLayerId = i2677[2]
  return i2676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2679 = data
  var i2681 = i2679[0]
  var i2680 = []
  for(var i = 0; i < i2681.length; i += 1) {
    i2680.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2681[i + 0]) );
  }
  i2678.qualityLevels = i2680
  var i2683 = i2679[1]
  var i2682 = []
  for(var i = 0; i < i2683.length; i += 1) {
    i2682.push( i2683[i + 0] );
  }
  i2678.names = i2682
  i2678.shadows = i2679[2]
  i2678.anisotropicFiltering = i2679[3]
  i2678.antiAliasing = i2679[4]
  i2678.lodBias = i2679[5]
  i2678.shadowCascades = i2679[6]
  i2678.shadowDistance = i2679[7]
  i2678.shadowmaskMode = i2679[8]
  i2678.shadowProjection = i2679[9]
  i2678.shadowResolution = i2679[10]
  i2678.softParticles = !!i2679[11]
  i2678.softVegetation = !!i2679[12]
  i2678.activeColorSpace = i2679[13]
  i2678.desiredColorSpace = i2679[14]
  i2678.masterTextureLimit = i2679[15]
  i2678.maxQueuedFrames = i2679[16]
  i2678.particleRaycastBudget = i2679[17]
  i2678.pixelLightCount = i2679[18]
  i2678.realtimeReflectionProbes = !!i2679[19]
  i2678.shadowCascade2Split = i2679[20]
  i2678.shadowCascade4Split = new pc.Vec3( i2679[21], i2679[22], i2679[23] )
  i2678.streamingMipmapsActive = !!i2679[24]
  i2678.vSyncCount = i2679[25]
  i2678.asyncUploadBufferSize = i2679[26]
  i2678.asyncUploadTimeSlice = i2679[27]
  i2678.billboardsFaceCameraPosition = !!i2679[28]
  i2678.shadowNearPlaneOffset = i2679[29]
  i2678.streamingMipmapsMemoryBudget = i2679[30]
  i2678.maximumLODLevel = i2679[31]
  i2678.streamingMipmapsAddAllCameras = !!i2679[32]
  i2678.streamingMipmapsMaxLevelReduction = i2679[33]
  i2678.streamingMipmapsRenderersPerFrame = i2679[34]
  i2678.resolutionScalingFixedDPIFactor = i2679[35]
  i2678.streamingMipmapsMaxFileIORequests = i2679[36]
  i2678.currentQualityLevel = i2679[37]
  return i2678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2689 = data
  i2688.weight = i2689[0]
  i2688.vertices = i2689[1]
  i2688.normals = i2689[2]
  i2688.tangents = i2689[3]
  return i2688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings"] = function (request, data, root) {
  var i2690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings' )
  var i2691 = data
  i2690.Event = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2691[0], i2690.Event)
  i2690.filterSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings', i2691[1], i2690.filterSettings)
  i2690.overrideMaterialId = i2691[2]
  i2690.overrideMaterialPassIndex = i2691[3]
  i2690.overrideShaderId = i2691[4]
  i2690.overrideShaderPassIndex = i2691[5]
  i2690.overrideMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2691[6], i2690.overrideMode)
  i2690.overrideDepthState = !!i2691[7]
  i2690.depthCompareFunction = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2691[8], i2690.depthCompareFunction)
  i2690.enableWrite = !!i2691[9]
  i2690.stencilSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.StencilStateData', i2691[10], i2690.stencilSettings)
  i2690.cameraSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings', i2691[11], i2690.cameraSettings)
  return i2690
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2692 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2693 = data
  i2692.m_GlyphIndex = i2693[0]
  i2692.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2693[1], i2692.m_GlyphValueRecord)
  return i2692
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2694 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2695 = data
  i2694.m_XCoordinate = i2695[0]
  i2694.m_YCoordinate = i2695[1]
  return i2694
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2696 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2697 = data
  i2696.m_XPositionAdjustment = i2697[0]
  i2696.m_YPositionAdjustment = i2697[1]
  return i2696
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2698 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2699 = data
  i2698.xPlacement = i2699[0]
  i2698.yPlacement = i2699[1]
  i2698.xAdvance = i2699[2]
  i2698.yAdvance = i2699[3]
  return i2698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.EnumDescription"] = function (request, data, root) {
  var i2700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.EnumDescription' )
  var i2701 = data
  i2700.Value = i2701[0]
  return i2700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings"] = function (request, data, root) {
  var i2702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings' )
  var i2703 = data
  i2702.RenderQueueType = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2703[0], i2702.RenderQueueType)
  i2702.LayerMask = i2703[1]
  var i2705 = i2703[2]
  var i2704 = []
  for(var i = 0; i < i2705.length; i += 1) {
    i2704.push( i2705[i + 0] );
  }
  i2702.PassNames = i2704
  return i2702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.StencilStateData"] = function (request, data, root) {
  var i2706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.StencilStateData' )
  var i2707 = data
  i2706.overrideStencilState = !!i2707[0]
  i2706.stencilReference = i2707[1]
  i2706.stencilCompareFunctionValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2707[2], i2706.stencilCompareFunctionValue)
  i2706.passOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2707[3], i2706.passOperationValue)
  i2706.failOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2707[4], i2706.failOperationValue)
  i2706.zFailOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i2707[5], i2706.zFailOperationValue)
  return i2706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings"] = function (request, data, root) {
  var i2708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings' )
  var i2709 = data
  i2708.overrideCamera = !!i2709[0]
  i2708.restoreCamera = !!i2709[1]
  i2708.offset = new pc.Vec4( i2709[2], i2709[3], i2709[4], i2709[5] )
  i2708.cameraFieldOfView = i2709[6]
  return i2708
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2710 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2711 = data
  i2710.m_XPlacement = i2711[0]
  i2710.m_YPlacement = i2711[1]
  i2710.m_XAdvance = i2711[2]
  i2710.m_YAdvance = i2711[3]
  return i2710
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Animation":{"playAutomatically":0,"clip":1,"clips":3,"wrapMode":4,"enabled":5},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset":{"AdditionalLightsRenderingMode":0,"LightRenderingMode":1,"MainLightRenderingModeValue":2,"SupportsMainLightShadows":3,"MixedLightingSupported":4,"MainLightShadowmapResolutionValue":5,"SupportsSoftShadows":6,"SoftShadowQualityValue":7,"ShadowDistance":8,"ShadowCascadeCount":9,"Cascade2Split":10,"Cascade3Split":11,"Cascade4Split":13,"CascadeBorder":16,"ShadowDepthBias":17,"ShadowNormalBias":18,"RequireDepthTexture":19,"RequireOpaqueTexture":20,"scriptableRendererData":21},"Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode":{"Disabled":0,"PerVertex":1,"PerPixel":2},"Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData":{"opaqueLayerMask":0,"transparentLayerMask":1,"RenderObjectsFeatures":2,"name":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects":{"settings":0,"name":1,"typeName":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings":{"Event":0,"filterSettings":1,"overrideMaterialId":2,"overrideMaterialPassIndex":3,"overrideShaderId":4,"overrideShaderPassIndex":5,"overrideMode":6,"overrideDepthState":7,"depthCompareFunction":8,"enableWrite":9,"stencilSettings":10,"cameraSettings":11},"Luna.Unity.DTO.UnityEngine.Assets.EnumDescription":{"Value":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings":{"RenderQueueType":0,"LayerMask":1,"PassNames":2},"Luna.Unity.DTO.UnityEngine.Assets.StencilStateData":{"overrideStencilState":0,"stencilReference":1,"stencilCompareFunctionValue":2,"passOperationValue":3,"failOperationValue":4,"zFailOperationValue":5},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings":{"overrideCamera":0,"restoreCamera":1,"offset":2,"cameraFieldOfView":6}}

Deserializers.requiredComponents = {"83":[84],"85":[84],"86":[84],"87":[84],"88":[84],"89":[84],"90":[72],"91":[1],"92":[93],"94":[93],"95":[93],"96":[93],"97":[93],"98":[93],"99":[100],"101":[100],"102":[100],"103":[100],"104":[100],"105":[100],"106":[100],"107":[100],"108":[100],"109":[100],"110":[100],"111":[100],"112":[100],"113":[1],"114":[69],"115":[116],"117":[116],"13":[12],"42":[12],"118":[1],"4":[1],"119":[5],"120":[12],"121":[18,12],"122":[69],"123":[18,12],"124":[12],"125":[12],"126":[69,12],"127":[12,18],"128":[12],"129":[12],"16":[13],"19":[18,12],"130":[12],"15":[13],"22":[12],"131":[12],"50":[12],"132":[12],"27":[12],"133":[12],"21":[12],"31":[12],"134":[12],"135":[18,12],"136":[12],"26":[12],"30":[12],"137":[12],"25":[18,12],"35":[12],"138":[139],"140":[139],"141":[139],"142":[139],"143":[1],"144":[1]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","UnityEngine.Rendering.Universal.UniversalAdditionalCameraData","UnityEngine.Light","UnityEngine.Rendering.Volume","UnityEngine.Rendering.VolumeProfile","HHGame","UnityEngine.Material","UnityEngine.Cubemap","UnityEngine.Texture2D","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.Rendering.UI.DebugUIHandlerCanvas","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.ContentSizeFitter","UnityEngine.Rendering.UI.DebugUIHandlerContainer","UnityEngine.Rendering.UI.DebugUIHandlerPanel","UnityEngine.UI.Text","UnityEngine.UI.ScrollRect","UnityEngine.UI.LayoutElement","UnityEngine.UI.Button","UnityEngine.Font","UnityEngine.UI.Scrollbar","UnityEngine.UI.Mask","UnityEngine.EventSystems.EventTrigger","UnityEngine.Rendering.UI.DebugUIHandlerValue","UnityEngine.Rendering.UI.DebugUIHandlerToggle","UnityEngine.UI.Toggle","UnityEngine.Rendering.UI.DebugUIHandlerIntField","UnityEngine.Rendering.UI.DebugUIHandlerUIntField","UnityEngine.Rendering.UI.DebugUIHandlerFloatField","UnityEngine.Rendering.UI.DebugUIHandlerEnumField","UnityEngine.Rendering.UI.DebugUIHandlerButton","UnityEngine.Rendering.UI.DebugUIHandlerFoldout","UnityEngine.Rendering.UI.UIFoldout","UnityEngine.GameObject","UnityEngine.Rendering.UI.DebugUIHandlerColor","UnityEngine.Rendering.UI.DebugUIHandlerIndirectFloatField","UnityEngine.Rendering.UI.DebugUIHandlerVector2","UnityEngine.Rendering.UI.DebugUIHandlerVector3","UnityEngine.Rendering.UI.DebugUIHandlerVector4","UnityEngine.Rendering.UI.DebugUIHandlerVBox","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.Rendering.UI.DebugUIHandlerHBox","UnityEngine.Rendering.UI.DebugUIHandlerGroup","UnityEngine.Rendering.UI.DebugUIHandlerBitField","UnityEngine.Rendering.UI.DebugUIHandlerIndirectToggle","UnityEngine.Rendering.UI.DebugUIHandlerToggleHistory","UnityEngine.Rendering.UI.DebugUIHandlerEnumHistory","UnityEngine.Rendering.UI.DebugUIHandlerRow","UnityEngine.Rendering.UI.DebugUIHandlerMessageBox","UnityEngine.Rendering.UI.DebugUIHandlerProgressBar","UnityEngine.Rendering.UI.DebugUIHandlerValueTuple","UnityEngine.Rendering.UI.DebugUIHandlerObject","UnityEngine.Rendering.UI.DebugUIHandlerObjectList","UnityEngine.Rendering.UI.DebugUIHandlerObjectPopupField","UnityEngine.Rendering.UI.DebugUIHandlerRenderingLayerField","UnityEngine.Rendering.UI.DebugUIHandlerPersistentCanvas","UnityEngine.Transform","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.Animation","UnityEngine.AnimationClip","UnityEngine.SkinnedMeshRenderer","UnityEngine.Rendering.Universal.Bloom","UnityEngine.Rendering.Universal.Tonemapping","UnityEngine.Rendering.Universal.ColorAdjustments","UnityEngine.Rendering.Universal.Vignette","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioClip","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Rendering.Universal.PixelPerfectCamera","UnityEngine.Rendering.Universal.UniversalAdditionalLightData","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Slider","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.85f2";

Deserializers.productName = "HungryHole";

Deserializers.lunaInitializationTime = "12/02/2026 23:39:55";

Deserializers.lunaDaysRunning = "0.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "0";

Deserializers.projectId = "1181777c80c23f442912afecb385b5fb";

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

Deserializers.runtimeAnalysisExcludedModules = "physics2d, particle-system, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.Unity-Technologies.com.unity.template.urp-blank";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "890b3aad-2ed0-42b2-a3bd-1a106b0bf8ee";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["Unity","Burst","BurstCompiler","ResetStaticsOnLoad"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","Pipeline","Console","ConsoleLogCapture","RuntimeBootstrap"],["Unity","Pipeline","RuntimePipelineBootstrap","RuntimeBootstrap"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

