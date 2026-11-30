I1126 19:02:28.845794      26 server.go:2787] Starting language server process with pid 9436
I1126 19:02:28.848466      26 workflow_python.go:21] run_workflow Python: interpreter "", embedded true
I1126 19:02:28.849554      26 server.go:2846] Language server version: 2.35.2
I1126 19:02:28.849554      26 server.go:1328] Language server will attempt to listen on host localhost
I1126 19:02:28.858745      26 server.go:1343] Language server listening on random port at 57710 for HTTPS (gRPC)
I1126 19:02:28.860277      26 server.go:1351] Language server listening on random port at 57708 for HTTP
I1126 19:02:28.860277      26 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1126 19:02:28.860277      26 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1126 19:02:28.860277      26 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1126 19:02:28.860277      26 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1126 19:02:28.880255      79 store_client.go:714] summary store: starting background reconciliation (trigger=empty_on_open)
I1126 19:02:28.880812      79 store_client.go:743] summary store: reconcile func returned 0 records, skipping
W1126 19:02:28.885662      26 defaults.go:712] failed to get cs path: cs path /usr/bin/cs invalid
I1126 19:02:28.885662      26 manager.go:162] Creating trajectory store manager with proto store and SQLite store
I1126 19:02:28.887273     150 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1126 19:02:28.887818     150 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:28.887818     150 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1126 19:02:28.888348     150 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:28.888348     150 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1126 19:02:28.888348     150 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:28.888348     150 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1126 19:02:28.920800      26 server.go:2349] Serving UI bundle from embedded assets
I1126 19:02:28.921330     108 server.go:5202] Auth succeeded, refreshing features and managers
I1126 19:02:28.922374      26 server.go:4660] Wrote hub discovery file: C:\Users\hp\.gemini\antigravity\daemon\hub_57708.json
I1126 19:02:28.922374      26 server.go:4243] initialized server successfully in 76.2902ms
I1126 19:02:30.292914      67 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1126 19:02:30.292914      67 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1126 19:02:30.292914      67 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1126 19:02:30.493495      53 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x9330340e7b11b006
I1126 19:02:30.839873      67 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x9c9880e37d6150c3
I1126 19:02:31.138084     260 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x6e29c076ea453459
I1126 19:02:31.310644      73 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x98015bc33af7d22c
I1126 19:02:31.406579     108 server.go:5221] State refresh took 2484ms
I1126 19:02:31.406579     150 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1126 19:02:31.406579     108 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 19:02:31.407219     150 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.407219     108 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 19:02:31.407219     108 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 19:02:31.407219     108 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 19:02:31.407219     150 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1126 19:02:31.407219     150 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1126 19:02:31.407834     108 server.go:5266] Retroactive projects migration enabled: true
I1126 19:02:31.408340     150 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.408340     150 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1126 19:02:31.408885     150 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.408885     150 manager.go:95] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is disabled, skipping entirely
I1126 19:02:31.408885     108 projects_migration.go:567] Projects migration already started or completed, skipping
I1126 19:02:31.409438     221 reconcile_summaries.go:94] [Summaries] reconcile checked 0 conversations, restored 0, cached 0, skipped 0, dropped 0, cancelled false in 0ms (resident: 0 -> 0)
I1126 19:02:31.410716     108 profiler.go:231] Continuous pprof profiling is disabled.
I1126 19:02:31.410716     271 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1126 19:02:31.410716     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 19:02:31.411833     271 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.411833     271 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1126 19:02:31.411833     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 19:02:31.411833     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 19:02:31.411833     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 19:02:31.411833     271 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.411833     271 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1126 19:02:31.412431     271 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.412431     271 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1126 19:02:31.412431     271 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1126 19:02:31.412431     271 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.412431     271 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1126 19:02:31.412431     271 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1126 19:02:31.412431     271 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.412968     271 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1126 19:02:31.412968     271 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.412968     271 manager.go:98] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is enabled
I1126 19:02:31.412968     271 manager.go:107] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 19:02:31.423599     249 auth_status_telemetry.go:58] [auth-status] rpc=has_auth_token has_token=true
I1126 19:02:31.494621     253 auth_status_telemetry.go:81] [auth-status] rpc=get_auth_status valid=true
I1126 19:03:18.771410     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 19:03:18.808946     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 19:03:18.808946     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 19:03:18.808946     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 19:03:25.451229     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 19:03:25.481896     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 19:03:25.481896     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 19:03:25.481896     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 19:08:29.391574    1374 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x3ae6610c98380365
I1126 19:08:29.709647    1386 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xc0e02037edae6af3
E1126 19:55:15.995572      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: i/o timeout
I1126 19:55:17.645527    1814 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x4885f7b279ebe8a7
I1126 19:55:18.183259    1925 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x7b9e52ea55eab5a7
I1126 20:00:29.483898    2465 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x375aee53da07c4d9
I1126 20:00:29.526740    2464 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x99012b3be1d410c7
I1126 20:06:30.226880    2909 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x5fd50c57cb11e789
I1126 20:06:30.533656    2910 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xeb2f4c6b8270e446
I1126 20:12:29.235776    3355 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x1905778b4b274304
I1126 20:12:29.360097    3356 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xfa85dfefe8c220d4
I1126 20:18:29.338903    3971 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xf6573b12ac45de2b
I1126 20:18:29.649772    3962 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x86241b5470cc2c2d
I1126 20:24:29.352220    4420 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x2313dea336ea88c9
I1126 20:24:29.585385    4455 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x11010c6467fe1397
I1126 20:30:29.207483    4802 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x413f4726c72959d2
I1126 20:30:29.363568    4867 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x847181703d68f6f7
I1126 20:36:29.414887    5439 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x8803aaa9638cfc9
I1126 20:36:29.500861    5440 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x475258baa58e8be1
I1126 20:39:30.505267     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:39:30.533320     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:39:30.533320     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:39:30.533320     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:40:43.595995    6530 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:2 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:7 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:61 saved_media_count:0 status:OK total_latency_ms:63 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:40:43.619686    6579 monitor_config_manager_external.go:53] externalMonitorConfigManager: initialized with embedded config (3 monitors)
I1126 20:40:43.620237    6579 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:40:43.620237    6579 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:40:45.641684    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2ce25c966f8c6a9a ResponseID: req_vrtx_011ChRnuv4DKafdchXAcENZ7
I1126 20:40:53.788559    6963 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:40:53.788559    6963 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:41:01.493715    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x147de368bfd99e24 ResponseID: req_vrtx_011ChRnw5M6cqdLF5zgRNdSh
I1126 20:41:05.871047    7108 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:41:05.871047    7108 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:41:09.779396    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x54d7f7a5be84ee47 ResponseID: req_vrtx_011ChRnwfjo5aQQNJHfMLfZP
I1126 20:41:10.988111    7152 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:41:10.988111    7152 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:41:14.777865    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x564ecbdd85610db7 ResponseID: req_vrtx_011ChRnx2xkG4jsn4mNL9hQw
I1126 20:41:19.395851    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x8b7c92e5d66f72f ResponseID: GVMIa_mGF--o28oPzMHmwQE
I1126 20:41:30.764215    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xcda82f97911f0518 ResponseID: req_vrtx_011ChRnyEP7m2eftKTybHG26
I1126 20:41:42.447986    7305 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:41:42.447986    7305 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:41:42.714553    7285 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x102de55332e1d888
I1126 20:41:42.775318    7112 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe5ca3381521e3dee
I1126 20:41:44.349102    7347 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:41:44.349635    7347 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:41:46.043425    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x4f90741705924a84 ResponseID: req_vrtx_011ChRnzNYmmULvQFuVxamna
I1126 20:41:46.095834    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3027e139caae2488 ResponseID: req_vrtx_011ChRnzNkS2bc76x8EZKZyC
I1126 20:41:49.179751    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xecda567e59303c13 ResponseID: req_vrtx_011ChRnzai2FByZe3Mfg2QnB
I1126 20:41:52.368334    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x9934d9ae1c0334cb ResponseID: req_vrtx_011ChRnzqH7WrsdL6JHmvWKe
I1126 20:41:52.527648    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3527dbaee7151353 ResponseID: req_vrtx_011ChRnzqu4rWoKviGykn2Vg
I1126 20:41:54.838266    7942 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:41:54.838266    7942 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:00.264171    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2d84878bdb33868 ResponseID: req_vrtx_011ChRo1PjFXePYCxdunQm8o
I1126 20:42:02.573598    8168 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:02.573598    8168 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:08.068947    8229 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:08.068947    8229 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:10.880076    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x66690aa339464ab0 ResponseID: TVMIa97jBITp7M8P65jFmA8
I1126 20:42:11.086517    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x150d0095bbb4c391 ResponseID: req_vrtx_011ChRo2CqBLyRkxZjhEVGJi
I1126 20:42:13.620467    8332 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:13.620467    8332 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:14.500991    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2117aa07f66d7983 ResponseID: UFMIa4qzOouM28oPkbXSMQ
I1126 20:42:16.804732    8397 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:16.804732    8397 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:17.230637    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xcb468b501a2bbe5a ResponseID: req_vrtx_011ChRo2eiBQSGCFWsQeDHLX
I1126 20:42:20.973652    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xa8ba76d617e87431 ResponseID: VlMIa8asLO2kvdIPvf-rcA
I1126 20:42:21.398689    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xb621e1699f6a86d1 ResponseID: req_vrtx_011ChRo2xPJx5veJfMMzt4g1
I1126 20:42:27.222196    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xb11d57644c72d6eb ResponseID: W1MIa7uYEIG9vdIP47qEsAY
I1126 20:42:30.881198    8542 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:30.881198    8542 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:31.082446    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xcd4b7d024cc6221b ResponseID: req_vrtx_011ChRo3fvP1FtyFH8yXVqoU
I1126 20:42:34.701388    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xffaa8a1676a53dd7 ResponseID: req_vrtx_011ChRo3xTJetQbJ4zpTyc3c
I1126 20:42:35.189473    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x954c0db885fe0069 ResponseID: ZVMIa5mCEc_QvdIPudjl-QY
I1126 20:42:37.486288    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x614908eff1f8caea ResponseID: req_vrtx_011ChRo49amueEH9mvVdMbnN
I1126 20:42:37.890883    8689 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:37.890883    8689 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:40.736840    8725 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:40.736840    8725 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:43.340623    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x8ec40edbd171c442 ResponseID: bVMIa4DuDrbbxs0PuaSOwQM
I1126 20:42:46.116784    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xf4f9308fb80f7309 ResponseID: req_vrtx_011ChRo4mGcvHAFptdYZxc3j
I1126 20:42:47.158408    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x6818cb11a07df753 ResponseID: req_vrtx_011ChRo4qimqTgkbe45dNoQF
I1126 20:42:47.249965    9003 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:47.249965    9003 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:42:50.691299    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xabbb98a08a307b20 ResponseID: req_vrtx_011ChRo57sNMV7jRqWoXJSk9
I1126 20:42:54.007971    9077 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:42:54.007971    9077 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
W1126 20:42:55.509534    6579 classifier.go:334] autorun: safety gate run failed, asking the user: generating and executing: transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-medium on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-medium on the server
I1126 20:42:57.697133    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xeb2f066a7e346ff8 ResponseID: req_vrtx_011ChRo5eWrbkoyAW4uaDNei
I1126 20:43:03.468727    9180 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:43:03.468727    9180 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:43:05.098258    9197 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:43:05.098258    9197 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:43:09.204617    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xe52223b5b9f9890a ResponseID: req_vrtx_011ChRo6UWd5DUiEdgsDd58V
I1126 20:43:13.961899    6353 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x152ac9a76c64bdad ResponseID: jFMIa-XrCvHp7M8P0bez8Q8
I1126 20:43:14.899002    9281 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:43:14.899002    9281 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:43:16.566613    9317 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:43:16.566613    9317 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:43:20.537959    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc43a9c05f6169350 ResponseID: req_vrtx_011ChRo7J75mag6NcDKzWawN
I1126 20:43:25.138090    9378 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:23 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:23 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:43:34.067290    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x83e8003e089aa0ec ResponseID: req_vrtx_011ChRo8KPFjrVpeV8reBr3i
I1126 20:43:35.660028    7347 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc4f09e2885717f05 ResponseID: req_vrtx_011ChRo8SjmC13UezKKCHTEw
I1126 20:43:39.538753    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x98ee7ea3d3814543 ResponseID: req_vrtx_011ChRo8iu7gRbEhZkwkC3Mb
I1126 20:43:50.881866    9628 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:43:50.882400    9628 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:43:52.937867    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x67955bae04739eb9 ResponseID: req_vrtx_011ChRo9hakpBGphkugyBrPz
I1126 20:43:54.827690    9628 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3fa5b6f20804f04e ResponseID: s1MIa_XzNcPs7M8P142z2Q8
I1126 20:43:56.848116    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xe66d79968aae41e2 ResponseID: req_vrtx_011ChRo9zbDBHAK2UmR6i8zK
I1126 20:44:41.112882    9628 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc7a4c67bd03eda14 ResponseID: 4lMIa_nyC8HznsEPvrCm4AE
I1126 20:45:13.027013    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1bd17aa91f0ff163 ResponseID: req_vrtx_011ChRoFZW1NXxdtRsSLgJym
I1126 20:45:21.978378    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xe2f528b0402ca192 ResponseID: req_vrtx_011ChRoG8pUWFo2nB2i36cPz
I1126 20:45:27.299433   11641 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:45:27.299433   11641 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:45:58.974959    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xdbad4cfbe8f74e5e ResponseID: req_vrtx_011ChRoJ1wnaBjNCwMqzHHiW
I1126 20:46:12.614952    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x238e25eb3c171524 ResponseID: req_vrtx_011ChRoKxNnP8isurPqMiYmN
I1126 20:46:17.511401    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x5dfe8b96c6741081 ResponseID: req_vrtx_011ChRoLJqMKGUmzCuB1CytQ
I1126 20:47:32.253834   12017 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xc75ec594e84caa1
I1126 20:47:35.169483   11718 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x519c3494363da133
I1126 20:47:42.125400    9628 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x815de1e233e7270b ResponseID: lFQIa57VK8TMkdUP4dns2A8
I1126 20:48:59.697567   12262 embeddedpython.go:217] run_workflow: unpacked the embedded Python into C:\Users\hp\AppData\Local\antigravity\python\f93c0f1135ee3e9d in 957ms
I1126 20:49:00.951590   12262 run_workflow_interpreter.go:192] run_workflow: using Python 3.13.18 at C:\Users\hp\AppData\Local\antigravity\python\f93c0f1135ee3e9d\python.exe (the bundled interpreter)
I1126 20:49:01.213302    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x86899d872b9f2ea1 ResponseID: req_vrtx_011ChRoYRaymPjR3osR4S5Cu
I1126 20:49:02.480695   12343 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.480695   12343 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.508258   12361 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.508258   12361 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.549047   12375 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.549047   12375 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.560837   12380 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.560837   12380 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.577493   12242 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.577493   12242 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.630873   13629 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.630873   13629 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.659577   14131 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.659577   14131 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.685849   13506 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.685849   13506 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.715197   14599 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.715197   14599 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.729326   14602 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.729326   14602 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.769915   15241 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.769915   15241 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.789651   14562 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.789651   14562 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.820005   15862 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.820005   15862 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.834801   15941 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.834801   15941 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.869578   15973 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.869578   15973 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.882943   16518 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.882943   16518 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.984890   17158 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:02.985422   17158 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:03.003083   17021 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:03.003083   17021 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:49:03.437274   15241 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.437822   12343 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.437822   14131 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.438377   13629 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.443401   14562 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.455939   12242 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.463514   12375 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 4s
I1126 20:49:03.534121   13506 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.534121   15973 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.579915   12361 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.587827   14599 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.619314   14602 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.645209   12380 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.663930   17021 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.699933   15862 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:03.753753   15941 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 1m0.557783497s
I1126 20:49:03.809236   16518 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 1m0.341762833s
I1126 20:49:03.823693   17158 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:04.403789    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x5072e0f1814900fa ResponseID: req_vrtx_011ChRoYf5bNZLmEt2izTBiV
I1126 20:49:07.885611   14131 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 5.155790713s
I1126 20:49:07.934795   14562 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 5.858538331s
I1126 20:49:07.944605   15973 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.744102938s
I1126 20:49:07.950187   13629 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.321438794s
I1126 20:49:07.958587   15241 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 6.085595088s
I1126 20:49:07.977366   12375 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 5.861259186s
I1126 20:49:08.039147   14599 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.744788151s
I1126 20:49:08.064723   14602 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.0088096s
I1126 20:49:08.070174   12361 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.547567218s
I1126 20:49:08.070174   17021 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 6.817943655s
I1126 20:49:08.148069   15862 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.849757148s
I1126 20:49:08.185488   12380 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 6.253021162s
I1126 20:49:08.199286   13506 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 6.173724709s
I1126 20:49:08.317954   17158 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 7.786351111s
I1126 20:49:09.920046   12343 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x64b4dd3dd75aecb9 ResponseID: 8FQIa6ioCrDLkdUPm_HN6QI
I1126 20:49:10.057131   18006 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:10.057131   18006 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:10.576544   12242 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xbd9724071c0679c5 ResponseID: 8FQIa_SOCcjZxs0P3vvIsAE
I1126 20:49:10.705603   18027 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:10.705603   18027 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:14.027862   18129 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:14.027862   18129 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:14.616096   12375 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 10.064907717s
I1126 20:49:15.434067   17021 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 13.44889796s
I1126 20:49:15.847846   12343 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x730c664c8747f725 ResponseID: 9FQIa4KgI9H4nsEPhNSl-QI
I1126 20:49:15.857416   18186 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:15.857416   18186 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:16.054497   15973 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 11.245905317s
I1126 20:49:16.104009   12361 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 9.825243392s
I1126 20:49:16.454010   14562 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xab8326cad428161f ResponseID: 9lQIa-q0JKOuvdIPiqmn8QM
I1126 20:49:16.456249   14599 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 9.917765844s
I1126 20:49:16.480033   13506 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x650925ac9dce1d27 ResponseID: 91QIa-GKCYj6xs0Pt7u86QY
I1126 20:49:16.484717   15862 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 14.223676395s
I1126 20:49:16.662106   17158 run.go:308] Run: attempt 3 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 13.428004692s
I1126 20:49:16.664464    6579 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:16.876318   18235 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:16.876318   18235 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:17.069160   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x9d9dbee6ef73f6a8 ResponseID: 9VQIa9ywNYOlkdUP7IiZ0AM
I1126 20:49:17.123052   18263 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:17.123052   18263 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:17.130836   14602 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xed3ad2dfb16671d3 ResponseID: -FQIa5OEBcTMkdUPr9rs2A8
I1126 20:49:17.134677   15241 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xa13570aab17829d2 ResponseID: 9lQIa8L2LIuBxs0Pvb-1sAc
I1126 20:49:17.273296   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x31a98eeba8ee1c1f ResponseID: -FQIa7rIAsGlkdUP0JeaMA
I1126 20:49:17.293121   18242 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:17.293121   18242 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:17.349482   18347 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:17.349482   18347 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:17.499611   18401 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:17.499611   18401 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:17.915982   18257 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:17.915982   18257 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
E1126 20:49:18.211330      68 client.go:148] Post "https://play.googleapis.com/log": read tcp 192.168.0.103:59998->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.
I1126 20:49:19.757304   12242 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xfe16ec97722fffb6 ResponseID: 9VQIa9zTBtW-vdIP3M-u6AY
I1126 20:49:19.784883   18478 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:19.784883   18478 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:20.045419   12343 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1437a7e39e08430 ResponseID: -lQIa5_ADLmbkdUP99XEmQ8
I1126 20:49:20.594127   13629 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:20.663697   13506 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:20.977281   12380 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xb6a482a00e8be134 ResponseID: 91QIa9_uDJ7insEP3Jic4Qk
I1126 20:49:21.690466   18663 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:21.690466   18663 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:21.987147   15241 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xf84e254b79668d55 ResponseID: _FQIa8jzJ6P-vdIP6s32aA
I1126 20:49:21.988720   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xabe428bdf192205c ResponseID: _FQIa-L5ELTz7M8PgoG8iQ8
I1126 20:49:22.009230   18697 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:22.009230   18697 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:22.015301   18710 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:22.015301   18710 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:22.617736    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x57706db2b75b7579 ResponseID: req_vrtx_011ChRoa2RkvMFguXscqskST
I1126 20:49:24.446930   14131 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:25.116254   18855 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:25.116254   18855 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:25.187405   12375 run.go:308] Run: attempt 4 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 20.302882544s
I1126 20:49:26.638644   13506 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1751364276810586 ResponseID: AVUIa_TAGeT6xs0Pr-SuiQo
I1126 20:49:26.773535   18907 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:26.773535   18907 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:27.283449   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x140394664011630d ResponseID: AVUIa6fnFub7nsEP5oKWwA8
I1126 20:49:27.284171   14562 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xb1a8db47412744f9 ResponseID: -1QIa72_M-vonsEP78fziQM
I1126 20:49:27.310564   18927 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:27.310564   18927 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:27.347265   18945 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:27.347265   18945 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:27.578307   12380 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2f4789dc6dd5847f ResponseID: AFUIa6PQBMbxnsEPweqagQM
I1126 20:49:27.603728   18966 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:27.603728   18966 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:27.727073   15241 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xa440919f149d30e4 ResponseID: AFUIa_KSIYHOvdIP5reouAc
I1126 20:49:27.874395   18994 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:27.874395   18994 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:28.376335   12361 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x8d476381e95cc6df ResponseID: AlUIa57tNoj6xs0P1eue0Q8
I1126 20:49:28.517367   19046 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:28.517367   19046 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:28.855714    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xbaeca2ae2e97d21e ResponseID: req_vrtx_011ChRoaUWuT9GSXWKAMqLnC
I1126 20:49:29.173059   15973 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2ea0db4b256a3bb5 ResponseID: BFUIa6qOCtma3boPrrm92QI
I1126 20:49:29.208030   19095 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:29.208030   19095 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:29.357469   17021 run.go:308] Run: attempt 4 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 28.896937251s
I1126 20:49:29.399236   14599 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x4dc187a0e7dbe41b ResponseID: A1UIa5X8BM6N7M8P6475gAE
I1126 20:49:29.558975   19125 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:29.558975   19125 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:30.469896   12380 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:30.478372   17158 run.go:308] Run: attempt 4 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 30.526840236s
I1126 20:49:30.535110   15241 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:31.262698   14602 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x10050cfb7bb561b0 ResponseID: _VQIa9OmCZTMvdIPgcP_wAU
I1126 20:49:31.405496   19271 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:31.405496   19271 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:31.409245   19287 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:31.409245   19287 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:31.622499   13506 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1ab0b8978e2a2c08 ResponseID: BVUIa4uEHdCEkdUPjMup0Q4
I1126 20:49:31.624119   12242 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x7119b7e5a9107d7a ResponseID: _lQIa7uDC8-e28oP3Znr6Q0
I1126 20:49:32.565664   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xfaab251280c58e31 ResponseID: BlUIa4-ZFPLaxs0P2Y6H8AM
I1126 20:49:32.591527   19379 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:32.591527   19379 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:33.221243   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xf2409f7683eadbcb ResponseID: BVUIa4OdCPmWvdIP-oPz2QE
I1126 20:49:33.360359   14562 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2fc5f8bb64ac690b ResponseID: BlUIa--bHKST3boPmsKFuAM
I1126 20:49:33.411507   19428 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:33.411507   19428 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:33.658269   15862 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x2db30492b5d0a462 ResponseID: B1UIa_OAHdyE28oP9vuwgQc
I1126 20:49:33.812394   19506 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:33.812394   19506 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:34.995360   15241 run.go:308] Run: attempt 2 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 5.770048995s
I1126 20:49:35.250836   12361 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xbfc342ea108e26cd ResponseID: B1UIa-SgK4HrkdUP46vAsA8
I1126 20:49:35.370604   19582 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:35.370604   19582 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:35.393866    6579 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc69c305f95747bcb ResponseID: req_vrtx_011ChRoayE3myX9bXUPSyLRf
I1126 20:49:35.586344   14562 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:49:37.196884   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc7b4cebf98d4de46 ResponseID: C1UIa4KED7v6xs0PhO3L0A0
I1126 20:49:37.347953   12380 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xdcca5371e15398fe ResponseID: C1UIa5mpCZ6OvdIP7rni4AQ
I1126 20:49:37.392227   19676 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:37.392227   19676 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:37.703586   14602 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1b5505bb6eed3ebe ResponseID: ClUIa8vQE6PCvdIP5aakuQE
I1126 20:49:39.458475   15973 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x8b0e98613cb06a13 ResponseID: CFUIa87xD4q-vdIPn6D4gAo
I1126 20:49:39.593155   19699 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:39.593155   19699 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:39.827921   12361 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3aa60e35c4d0d0f5 ResponseID: DVUIa9aGMNLe28oPqv2YuQg
I1126 20:49:41.145263   15862 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x21fd9d1b9e55a8ca ResponseID: DFUIa_moD7W5kdUP2MDfEA
I1126 20:49:41.361846   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x871ea0e405b9dbc1 ResponseID: D1UIa9SYIdnDvdIP2onQsQ4
I1126 20:49:43.514188   15973 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x211593eab633a4c2 ResponseID: EVUIa4CWN4j6xs0P4bu86QY
I1126 20:49:45.830078   15241 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x31104447ba3c6415 ResponseID: EVUIa_DvIPm4kdUPsNjbwA8
I1126 20:49:48.727072   12375 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xcdc8aa940b3dd0d4 ResponseID: FlUIa8LgEKm0kdUPrJmKiQ8
I1126 20:49:48.869126   19805 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:49:48.869126   19805 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:49:50.902245   12375 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 13.198220009s
E1126 20:50:16.461184      68 client.go:148] Post "https://play.googleapis.com/log": write tcp 192.168.0.103:53844->172.217.119.4:443: wsasend: An existing connection was forcibly closed by the remote host.
I1126 20:50:17.317109   17021 run.go:308] Run: attempt 5 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:60067->172.217.115.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 1m3.912428431s
I1126 20:50:20.067248   17158 run.go:308] Run: attempt 5 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58729->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 56.076098331s
E1126 20:50:21.571271      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
I1126 20:50:23.191215   12375 run.go:308] Run: attempt 2 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58737->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 6.450725318s
I1126 20:50:23.202683   16518 run.go:308] Run: attempt 2 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58733->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 4.914827777s
I1126 20:50:23.401041   15941 run.go:308] Run: attempt 2 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58712->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 5.84237366s
E1126 20:50:26.743073      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
E1126 20:50:31.904832      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
E1126 20:50:37.047919      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
E1126 20:50:42.182834      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
I1126 20:50:47.196072   16518 run.go:308] Run: attempt 3 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58727->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 12.465682769s
E1126 20:50:47.343678      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
E1126 20:50:48.153107      73 errorreport.go:282] Failed to poll ListExperiments: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:listExperiments": read tcp 192.168.0.103:49678->172.217.113.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.
I1126 20:50:48.297356   15941 run.go:308] Run: attempt 3 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58719->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 11.012130795s
I1126 20:50:48.697695   12375 run.go:308] Run: attempt 3 failed (request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": read tcp 192.168.0.103:58724->172.217.112.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.), retrying in 11.935370846s
E1126 20:50:50.897953   19961 interceptor.go:70] /exa.language_server_pb.LanguageServerService/GetCascadeNuxes (unknown): Get "https://daily-cloudcode-pa.googleapis.com/v1internal/cascadeNuxes?page_size=1000": dial tcp: lookup daily-cloudcode-pa.googleapis.com: no such host
E1126 20:50:52.486413      68 client.go:148] Post "https://play.googleapis.com/log": dial tcp: lookup play.googleapis.com: no such host
I1126 20:50:58.718649   13506 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 5.052269213s
I1126 20:50:59.662762   15941 run.go:308] Run: attempt 4 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 30.673034381s
I1126 20:51:00.129732   16518 run.go:308] Run: attempt 4 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 28.479843165s
I1126 20:51:01.064592   12375 run.go:308] Run: attempt 4 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 27.541129004s
I1126 20:51:01.387996   12242 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 4s
I1126 20:51:02.336022   14602 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 4s
I1126 20:51:04.688018   13506 run.go:308] Run: attempt 2 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 59.328544084s
I1126 20:51:05.146211   15241 run.go:308] Run: attempt 1 failed (transport error (Unavailable, HTTP 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server: UNAVAILABLE (code 503): No capacity available for model gemini-4-hydrogen-tiered-high on the server), retrying in 58.556725239s
I1126 20:51:06.536207   13629 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:51:10.070445   15973 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x51a254278db070e4 ResponseID: ZlUIa8z_Lv67vdIP2-eeaA
I1126 20:51:10.205939   20488 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:10.205939   20488 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:11.493252   14599 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3f40a39fbfd86dd7 ResponseID: CFUIa6atF8_4nsEPpOLk8Qw
I1126 20:51:11.511966   20510 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:11.511966   20510 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:13.814911   12242 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xcf92f2d658e24f77 ResponseID: ZlUIa8uqDtnDvdIP2onQsQ4
I1126 20:51:13.873706   15862 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x94bf275db68e30b9 ResponseID: Z1UIa-DtLbmbkdUPnKvE0Q4
I1126 20:51:13.948290   20667 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:13.948290   20667 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:16.166859   20672 cascade_manager.go:2684] Cancel requested for cascade 30b9009a-bf01-4ed8-b77d-519ebc18d8a4 (kill_background_tasks=true)
I1126 20:51:16.898001   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xc89a3f202c4b63d3 ResponseID: a1UIa9DRJP-b3boP3PTQ4Ao
I1126 20:51:17.061595   15973 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xd4562e8340fa4247 ResponseID: blUIa_60JLmbkdUPnKvE0Q4
I1126 20:51:17.842163   20790 cascade_manager.go:2684] Cancel requested for cascade ad00e9d4-1aa4-4d9c-82c3-8f0a96ddcd9a (kill_background_tasks=true)
I1126 20:51:18.456392   14562 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xe4020872daafca53 ResponseID: EFUIa7f6EIHrkdUP46vAsA8
I1126 20:51:18.533640   20834 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:18.533640   20834 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:20.436489   14602 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x7052ac0f840896af ResponseID: Z1UIa7inDoH9vdIPvpyDqAk
I1126 20:51:20.578044   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xeff35fe8b3075c5f ResponseID: blUIa9yNFryc3boPkcyD2Aw
I1126 20:51:20.713520   20924 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:20.713520   20924 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:22.626289   14562 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x86dfea5697c25895 ResponseID: c1UIa7mHMIzp7M8P27argQ8
I1126 20:51:23.535497   20997 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:23.536085   20997 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:23.758801   17021 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x362b13f9e17fa67f ResponseID: dlUIa4u4Bb_6xs0PiNLxYQ
I1126 20:51:24.002708   21016 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:24.002708   21016 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:24.435668   21045 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:24.435668   21045 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:24.948423   12380 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x563b51c244be31b ResponseID: bVUIa9aLE8WX3boP7o_dkAY
I1126 20:51:26.309899   14599 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xbff3cee8ee586f5e ResponseID: bVUIa9q8OaST3boPmsKFuAM
I1126 20:51:26.504437   20801 cascade_manager.go:2684] Cancel requested for cascade 28cec2ab-d18b-4407-99a1-e89833311405 (kill_background_tasks=true)
I1126 20:51:26.515286   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x4fe86c500fe8d192 ResponseID: dVUIa83sCPSC28oPrbOC0QE
I1126 20:51:27.527098   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x9b6c0f21560bb102 ResponseID: dlUIa-2yPIizkdUPrKqHqQI
I1126 20:51:27.670453   21192 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:27.670453   21192 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:27.724502   14562 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:51:27.762749   17158 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1a27a487da362e91 ResponseID: cFUIa67qN_eskdUP66PSoA8
I1126 20:51:28.310613   21236 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:28.310613   21236 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:29.099593   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x926cc16b01ba45a6 ResponseID: e1UIa-P3I-uIxs0P0u764Ak
I1126 20:51:29.828256   17021 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xf56a706704ad98db ResponseID: e1UIa-nfAoG9vdIP47qEsAY
I1126 20:51:30.469425   12242 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x3f654959c6ca5c00 ResponseID: clUIa7H_Ac6N7M8P6475gAE
I1126 20:51:30.469425   12375 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x7253c3b63b81e8ff ResponseID: fVUIa5LFFqmV3boPubGVoA4
I1126 20:51:30.488224   21433 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:30.488224   21433 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:30.624995   15941 run.go:308] Run: attempt 5 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 49.595641362s
I1126 20:51:31.909158   14602 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xb92a9356e9f12b99 ResponseID: fFUIa5aXHYXpkdUPg7qwuAM
I1126 20:51:32.048455   21490 cascade_manager.go:2684] Cancel requested for cascade 169eb66b-344d-4961-a8fa-9009eb246484 (kill_background_tasks=true)
I1126 20:51:32.584197   12375 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:51:32.611936   16518 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xe306e8572211d8b2 ResponseID: fVUIa_jDEvHp7M8P0bez8Q8
I1126 20:51:32.700720   14602 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:51:33.125107   17158 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x1cea3911bb71375a ResponseID: flUIa6D7KOuykdUP38HckA4
I1126 20:51:33.215588   21627 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:33.215588   21627 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
I1126 20:51:34.003804   13629 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xa6ce926c6d96b95f ResponseID: flUIa6XiGKWzkdUPhMbQ8Aw
I1126 20:51:35.406215   12343 run.go:308] Run: attempt 1 failed (transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Resets in 0s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Resets in 0s.), retrying in 4s
I1126 20:51:35.511878   17021 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xfaaab597f44fa044 ResponseID: f1UIa73QC6mV3boPubGVoA4
I1126 20:51:36.092331   17158 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0xac4ea333f71048d5 ResponseID: glUIa8mVHO2kvdIPvf-rcA
I1126 20:51:36.252781   14131 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse Trace: 0x94ca4267ad465a12 ResponseID: gFUIa-vuFeOwvdIP-bGYiAE
I1126 20:51:36.269230   21916 cascade_manager.go:2684] Cancel requested for cascade 89fa587b-96ad-4bed-bc9f-efb7799140bf (kill_background_tasks=true)
I1126 20:51:36.427640   21938 trusted_escape.go:177] [trusted-cli-escape] escapable binaries=[]
I1126 20:51:36.427640   21938 trusted_escape.go:179] [trusted-cli-escape] no escapable binaries; escape wiring skipped
E1126 20:51:36.754453   17021 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h49m39s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h49m39s.
I1126 20:51:36.756215   21957 cascade_manager.go:2684] Cancel requested for cascade de6a77bf-b05e-432e-84fd-38e021433406 (kill_background_tasks=true)
I1126 20:51:36.765829   22007 cascade_manager.go:2684] Cancel requested for cascade 1f199383-1025-4556-a1c2-36768f70b202 (kill_background_tasks=true)
I1126 20:51:36.765829   21981 cascade_manager.go:2684] Cancel requested for cascade 41d8632d-2c9f-4e54-801b-1657b237ad61 (kill_background_tasks=true)
I1126 20:51:36.765829   22025 cascade_manager.go:2684] Cancel requested for cascade c6cf3cbe-3901-44de-bd0a-ba316dbfbbe1 (kill_background_tasks=true)
I1126 20:51:36.775160   21997 cascade_manager.go:2684] Cancel requested for cascade 583e1597-436b-46cb-9328-ffa50c1950a7 (kill_background_tasks=true)
I1126 20:51:36.778490   22053 cascade_manager.go:2684] Cancel requested for cascade c0737db8-37fc-41f8-a0dc-8d45161b7aeb (kill_background_tasks=true)
I1126 20:51:36.778490   21948 cascade_manager.go:2684] Cancel requested for cascade 98e4464f-be3e-4e33-b69c-1ea67205c281 (kill_background_tasks=true)
I1126 20:51:36.800822   21773 cascade_manager.go:2684] Cancel requested for cascade 3c11e5fd-cd26-44b0-bea9-fe1b896844d1 (kill_background_tasks=true)
I1126 20:51:36.803789   17918 cascade_manager.go:2684] Cancel requested for cascade c8f46ae0-a37d-4d90-add8-972cfc255208 (kill_background_tasks=true)
I1126 20:51:36.803789   22090 cascade_manager.go:2684] Cancel requested for cascade d2876165-0b76-471c-b953-1c39fe500a9c (kill_background_tasks=true)
I1126 20:51:36.818971   22117 cascade_manager.go:2684] Cancel requested for cascade 3a3554fa-5ded-4702-b80c-5bd5c24c9ef1 (kill_background_tasks=true)
I1126 20:51:36.827151   22110 cascade_manager.go:2684] Cancel requested for cascade c2421f05-8221-4f30-be63-e98875ecc3e6 (kill_background_tasks=true)
I1126 20:51:36.836954   22152 cascade_manager.go:2684] Cancel requested for cascade 6058e7b8-6e10-4034-9fd6-bc881646b4c1 (kill_background_tasks=true)
E1126 20:51:49.670321    6579 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h48m54s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h48m54s.
E1126 20:51:49.672110    6579 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h48m54s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h48m54s.
I1126 20:52:09.786588     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:52:09.788667     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:52:09.788667     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:52:09.788667     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:52:17.064578     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:52:17.078059     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:52:17.078059     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:52:17.078059     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:52:21.521295     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:52:21.525784     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:52:21.525784     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:52:21.525784     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:52:46.281635     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:52:46.285401     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:52:46.285401     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:52:46.285401     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:52:49.815546   22941 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:0 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:1 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:52:49.845174   22997 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:52:49.845174   22997 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:52:50.084239   22942 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x58d3be843196b75e
I1126 20:52:50.196149   22996 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe6f1b57c02d2459e
E1126 20:52:51.089072   22997 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m52s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m52s.
E1126 20:52:51.090132   22997 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m52s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m52s.
I1126 20:52:57.123970     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:52:57.126492     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:52:57.126492     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:52:57.126492     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:53:01.004548     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:53:01.011394     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:53:01.011394     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:53:01.011394     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:53:04.146402   23466 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:1 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:1 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:53:04.176941   23467 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:53:04.176941   23467 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
E1126 20:53:49.229109   23467 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m27s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m27s.
E1126 20:53:49.233133   23467 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m27s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h47m27s.
I1126 20:54:25.120535     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:54:25.148942     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:54:25.148942     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:54:25.148942     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:54:31.697610     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:54:31.723825     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:54:31.723825     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:54:31.723825     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:54:39.131416   24166 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:0 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:1 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:54:39.163760   24167 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:54:39.163760   24167 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
E1126 20:55:10.776659      68 client.go:148] Post "https://play.googleapis.com/log": read tcp 192.168.0.103:63749->172.217.119.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.
E1126 20:55:24.194242   24167 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h45m52s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h45m52s.
E1126 20:55:24.199493   24167 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h45m52s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h45m52s.
E1126 20:55:36.177414      68 client.go:148] Post "https://play.googleapis.com/log": read tcp 192.168.0.103:51357->172.217.119.4:443: wsarecv: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.
I1126 20:56:09.503635     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 20:56:09.526693     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 20:56:09.526693     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 20:56:09.526693     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 20:56:17.496625   24839 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:0 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:1 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 20:56:17.541242   24840 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 20:56:17.541242   24840 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
E1126 20:56:42.434949      68 client.go:148] Post "https://play.googleapis.com/log": write tcp 192.168.0.103:63638->172.217.119.4:443: wsasend: An existing connection was forcibly closed by the remote host.
E1126 20:57:02.419305   24840 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h44m14s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h44m14s.
E1126 20:57:02.427620   24840 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h44m14s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h44m14s.
E1126 20:57:32.327290      68 client.go:148] Post "https://play.googleapis.com/log": write tcp 192.168.0.103:63749->172.217.117.4:443: wsasend: An existing connection was forcibly closed by the remote host.
I1126 20:58:29.251589   25610 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x1e1cb28b9a4b2ab3
I1126 20:58:29.507575   25609 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x90d978cfdc5f1c1d
I1126 21:02:07.245122     216 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 21:02:07.247576     216 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 21:02:07.247576     216 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 21:02:07.247576     216 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 21:02:20.709544   26512 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[active_user_state_latency_ms:0 blocking:false cascade_id:3b2744b9-b2cd-487e-8619-6aa4de2d7c2e cascade_send_latency_ms:0 hydrate_slash_commands_latency_ms:0 load_trajectory_latency_ms:0 media_count:0 media_summaries_latency_ms:0 message_origin:AGENT_MESSAGE_ORIGIN_UNSPECIFIED resolve_agent_config_latency_ms:0 save_media_latency_ms:0 saved_media_count:0 status:OK total_latency_ms:0 trajectory_id:c1226178-14b2-4e84-955b-c2ef2dff6c72 user_prompt_submit_hooks_latency_ms:0]
I1126 21:02:20.749886   26513 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
I1126 21:02:20.749886   26513 monitoring.go:476] [Sonar] Resolved active tags: [jetski_mode_auto policy_guardian sonar_skip_tags] (detected surface: "")
E1126 21:02:22.258460   26513 errorreport.go:282] agent executor error: generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h38m21s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h38m21s.
E1126 21:02:22.260001   26513 errorreport.go:282] generating and executing: transport error (ResourceExhausted, HTTP 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h38m21s.: RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 167h38m21s.
I1126 21:04:29.409938   27110 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x57cf41f90a3c7c53
I1126 21:04:29.433507   27111 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xec9930b39c7a72c4
I1126 21:10:29.542777   27797 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x1308baf5ef088248
I1126 21:10:38.345936   27798 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x887305c020e6002c
I1126 21:16:29.337044   28476 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xf24c25c0cde199c9
I1126 21:16:29.448245   28475 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xc04f2279cfdd6e84
I1126 21:22:29.396975   29148 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xbabc284133a02d3
I1126 21:22:29.622423   29138 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xf55a773c396cde52
I1126 21:28:29.158295   29815 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x6ecc75cf963ba03a
I1126 21:28:29.547781   29830 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xeaceaada66b6634d
I1126 21:34:29.479483   30504 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x9b02411ededa1b52
I1126 21:34:29.517827   30503 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xa9fee0f37a2d4459
I1126 21:40:29.463818   31180 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x2ef3926b3b5959e7
I1126 21:40:29.463818   31179 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe1b8a39c4ff9e19a
I1126 21:46:29.233864   31866 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x618fb3a611007532
I1126 21:46:29.383413   31867 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x257befb7e3b8ea06
I1126 21:52:29.376582   32495 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x4bf7d7bfc3130f7f
I1126 21:52:29.380399   32559 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x2d71a74fb7f11cc6
I1126 21:58:29.495971   33255 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x876a662d666efe9b
I1126 21:58:29.499807   33256 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xf837e570a358c08d
I1126 22:00:31.459568   33535 first_send_latency.go:415] Slow agent state stream first send (Conversation ID: 3b2744b9-b2cd-487e-8619-6aa4de2d7c2e, Send: 58.3739ms, Time to first send: 388.0457ms), payload stats:
  accumulated_sections_bytes: 1094
  artifact_snapshots_bytes: 1271
  artifact_snapshots_count: 7
  bg_tasks_bytes: 0
  bg_tasks_count: 0
  compaction_info_bytes: 0
  conversation_id: 3b2744b9-b2cd-487e-8619-6aa4de2d7c2e
  cost_summary_bytes: 0
  credit_summary_bytes: 0
  em_bytes: 0
  em_count: 0
  generic_args_bytes: 0
  generic_media_bytes: 0
  generic_other_count: 0
  generic_packed_only_count: 0
  generic_payload_bytes: 22384
  generic_render_info_bytes: 89091
  generic_result_bytes: 0
  generic_with_render_info_count: 38
  gm_bytes: 901
  gm_count: 1
  latency_ms: 58
  mark_subscribing_ms: 11
  mark_trajectory_loaded_ms: 0
  pending_agent_messages_bytes: 0
  rehydration_enabled: false
  step_metadata_bytes: 26145
  step_tool_bytes_invoke_subagent: 5000
  step_tool_bytes_read_file: 8210
  step_tool_bytes_run_command: 78006
  step_tool_bytes_run_workflow: 120262
  step_tool_bytes_schedule: 2059
  step_tool_bytes_update_focus: 3278
  step_tool_bytes_update_steps: 3168
  step_tool_bytes_write_file: 1588
  step_tool_count_invoke_subagent: 2
  step_tool_count_read_file: 7
  step_tool_count_run_command: 14
  step_tool_count_run_workflow: 1
  step_tool_count_schedule: 2
  step_tool_count_update_focus: 7
  step_tool_count_update_steps: 4
  step_tool_count_write_file: 1
  step_type_bytes_CORTEX_STEP_TYPE_ERROR_MESSAGE: 7444
  step_type_bytes_CORTEX_STEP_TYPE_GENERIC: 221571
  step_type_bytes_CORTEX_STEP_TYPE_PLANNER_RESPONSE: 29529
  step_type_bytes_CORTEX_STEP_TYPE_SYSTEM_MESSAGE: 124842
  step_type_bytes_CORTEX_STEP_TYPE_USER_INPUT: 3922
  step_type_count_CORTEX_STEP_TYPE_ERROR_MESSAGE: 7
  step_type_count_CORTEX_STEP_TYPE_GENERIC: 38
  step_type_count_CORTEX_STEP_TYPE_PLANNER_RESPONSE: 25
  step_type_count_CORTEX_STEP_TYPE_SYSTEM_MESSAGE: 12
  step_type_count_CORTEX_STEP_TYPE_USER_INPUT: 6
  steps_bytes: 387308
  steps_count: 88
  subagents_bytes: 0
  subagents_count: 0
  time_to_first_send_ms: 388
  total_bytes: 403908
  traj_file_diffs_bytes: 0
  traj_file_diffs_count: 0
  trajectory_length: 88
  trajectory_verbosity: CLIENT_TRAJECTORY_VERBOSITY_PROD_UI
I1126 22:04:29.456743   34029 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x11a3b3d41191214
I1126 22:04:29.548734   34030 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x7bfc9126f93d0f66
I1126 22:10:29.240206   34716 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe071f73bda3494fd
I1126 22:10:29.389945   34717 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x7da13c0ccc8f7d94
I1126 22:16:29.404205   35408 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x3297178dba80d252
I1126 22:16:29.545358   35409 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xbe19cc2c77324791
I1126 22:22:29.367728   36024 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x8630b6dcc1efe367
I1126 22:22:29.417282   36023 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xf536b018588f5def
I1126 22:28:29.258353   36720 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xfc1b129eac5c1922
I1126 22:28:29.467569   36721 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x4c53d4862b24c8e4
I1126 22:34:29.278969   37448 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x9f190a6596999e5a
I1126 22:34:29.414532   37449 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x37f592b99806c172
I1126 22:40:29.540656   38561 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x141d2e2238ed781f
I1126 22:40:29.586513   38560 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x53fac335c38f9c81
I1126 22:46:29.160067   39358 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x951812aed03627fb
I1126 22:46:29.502116   39357 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe04ddef623bad822
I1126 22:52:29.529416   40258 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xf4e8db6b864b9ebf
I1126 22:52:29.530559   40257 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x159383d4ca1851ae
I1126 22:58:29.273502   41636 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xe468ffcbcb8bd25a
I1126 22:58:29.404479   41637 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x5dc512ca4b3d508f
I1126 23:04:29.409833   42283 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xfb5201172b59a86d
I1126 23:04:29.446578   42350 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x4b9d20e5a0cfa347
I1126 23:10:29.537301   42964 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xff0ccb2462c2774f
I1126 23:10:29.698873   43020 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x3461fabab3870f9e
I1126 23:16:29.451206   43693 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x996725a5a29b202
I1126 23:16:29.670445   43692 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x2726c2ddc917655f
I1126 23:22:29.424158   44366 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xa1dde51b4147453c
I1126 23:22:29.441138   44365 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x5811ff7906a9453c
I1126 23:28:29.461549   45065 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x91a1d983157c7dd
I1126 23:28:29.476725   45064 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x15c8ac5f3789c3a6
I1126 23:34:29.516623   45767 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xb29e759bb1afa8b8
I1126 23:34:30.088170   45766 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x4c482bacd88b42d6
