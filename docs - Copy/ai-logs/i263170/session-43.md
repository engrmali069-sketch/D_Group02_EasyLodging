I1127 17:15:23.822390      22 server.go:2787] Starting language server process with pid 1908
I1127 17:15:23.822941      22 workflow_python.go:21] run_workflow Python: interpreter "", embedded true
I1127 17:15:23.824596      22 server.go:2846] Language server version: 2.35.2
I1127 17:15:23.824596      22 server.go:1328] Language server will attempt to listen on host localhost
I1127 17:15:23.835111      22 server.go:1343] Language server listening on random port at 57291 for HTTPS (gRPC)
I1127 17:15:23.835671      22 server.go:1351] Language server listening on random port at 57289 for HTTP
I1127 17:15:23.842801      22 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1127 17:15:23.842801      22 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:15:23.842801      22 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:15:23.842801      22 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:15:23.910576     102 store_client.go:714] summary store: starting background reconciliation (trigger=startup)
I1127 17:15:23.933337     102 store_client.go:764] summary store: reconciliation complete, synced 21 records
W1127 17:15:23.951417      22 defaults.go:712] failed to get cs path: cs path /usr/bin/cs invalid
I1127 17:15:23.951417      22 manager.go:162] Creating trajectory store manager with proto store and SQLite store
I1127 17:15:23.968947     163 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1127 17:15:23.969495     163 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:23.969495     163 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1127 17:15:23.970064     163 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:23.970064     163 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1127 17:15:23.970609     163 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:23.970609     163 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1127 17:15:24.010552      22 server.go:2349] Serving UI bundle from embedded assets
I1127 17:15:24.010552     167 server.go:5202] Auth succeeded, refreshing features and managers
I1127 17:15:24.010552      22 server.go:4660] Wrote hub discovery file: C:\Users\hp\.gemini\antigravity\daemon\hub_57289.json
I1127 17:15:24.010552      22 server.go:4243] initialized server successfully in 192.7959ms
I1127 17:15:25.135848      41 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:15:25.135848      41 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:15:25.135848      41 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:15:25.198522      82 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xdb38f95342020e29
I1127 17:15:25.499570      41 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xb6f059579498689f
I1127 17:15:25.769983     250 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xd22c147da34729a7
I1127 17:15:26.039185      47 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xd0f43a6b04acd2ed
I1127 17:15:26.123787     163 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1127 17:15:26.123787     167 server.go:5221] State refresh took 2110ms
I1127 17:15:26.124354     167 server.go:5237] [RemoteControl] Subscription callback triggered.
I1127 17:15:26.124354     163 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.125061     163 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1127 17:15:26.125061     163 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1127 17:15:26.125599     167 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1127 17:15:26.125599     167 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1127 17:15:26.125599     167 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1127 17:15:26.125599     167 server.go:5266] Retroactive projects migration enabled: true
I1127 17:15:26.125599     163 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.126145     163 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1127 17:15:26.126683     163 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.126683     163 manager.go:95] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is disabled, skipping entirely
I1127 17:15:26.127226     167 projects_migration.go:567] Projects migration already started or completed, skipping
I1127 17:15:26.131274     274 reconcile_summaries.go:94] [Summaries] reconcile checked 21 conversations, restored 0, cached 21, skipped 0, dropped 0, cancelled false in 3ms (resident: 0 -> 0)
I1127 17:15:26.165535     167 profiler.go:231] Continuous pprof profiling is disabled.
I1127 17:15:26.165535     280 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1127 17:15:26.166068     253 server.go:5237] [RemoteControl] Subscription callback triggered.
I1127 17:15:26.166708     280 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.166708     280 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1127 17:15:26.166708     253 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1127 17:15:26.166708     253 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1127 17:15:26.166708     253 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1127 17:15:26.166708     280 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.167322     280 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1127 17:15:26.167322     280 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.167322     280 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1127 17:15:26.167322     280 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1127 17:15:26.168401     280 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.168401     280 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1127 17:15:26.168401     280 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1127 17:15:26.168401     280 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.168952     280 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1127 17:15:26.168952     280 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.168952     280 manager.go:98] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is enabled
I1127 17:15:26.169484     280 manager.go:107] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] already has status MIGRATION_STATUS_COMPLETED, skipping
I1127 17:15:26.263329     354 auth_status_telemetry.go:58] [auth-status] rpc=has_auth_token has_token=true
I1127 17:15:26.334600     328 auth_status_telemetry.go:81] [auth-status] rpc=get_auth_status valid=true
I1127 17:37:16.608800    1929 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xe4ac21e0cf15846c
I1127 17:37:16.833083    1928 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0xcb539eced9683e10
W1127 17:39:16.060952     275 extract_searchable_content.go:54] conversationsearch: loading trajectory 3b2744b9-b2cd-487e-8619-6aa4de2d7c2e for index extraction: trajectory 3b2744b9-b2cd-487e-8619-6aa4de2d7c2e not found: GetFileAttributesEx C:\Users\hp\.gemini\antigravity\conversations\3b2744b9-b2cd-487e-8619-6aa4de2d7c2e.db: The system cannot find the file specified.
E1127 17:39:16.060952    2659 projects.go:204] projects store: project_store_get_file_missing: missing project file: open C:/Users/hp/.gemini/config/projects/f5b79e9d-5690-437b-90b9-ef49d9291410.json: The system cannot find the file specified.
E1127 17:39:16.062542    2659 errorreport.go:282] missing project file: open C:/Users/hp/.gemini/config/projects/f5b79e9d-5690-437b-90b9-ef49d9291410.json: The system cannot find the file specified.
I1127 17:42:06.666673    3208 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:42:06.666673    3208 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:42:06.666673    3208 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:42:07.128343    3208 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xc7907ad752080831
I1127 17:42:07.417676    3208 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x8182a9ef03a9f899
I1127 17:42:12.609602    3217 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1127 17:42:12.609602    3217 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:42:12.610324    3217 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:42:12.610324    3217 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:42:23.845190      47 model_configs.go:234] Auth mode is unspecified, skipping fetchAvailableModels and returning empty response
W1127 17:42:23.856340    3398 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:42:23.856340    3398 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:42:23.861270      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
W1127 17:42:24.250757    3377 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:42:24.251238    3377 errorreport.go:282] error getting token source: You are not logged into Antigravity.
I1127 17:42:24.252971    3375 login_telemetry.go:118] [auth-login] attempt=2 step=started
W1127 17:42:24.252971    3377 cache.go:169] Cache(userInfo): Singleflight refresh failed: failed to get load code assist response: error getting token source: You are not logged into Antigravity.
E1127 17:42:24.253681    3377 errorreport.go:282] failed to get load code assist response: error getting token source: You are not logged into Antigravity.
I1127 17:42:24.253681    3422 login_telemetry.go:118] [auth-login] attempt=2 step=listener_bound listener_mode=dual_stack session_mode=loopback
I1127 17:42:24.256299    3422 login_telemetry.go:118] [auth-login] attempt=2 step=browser_open_requested browser_open_result=started browser_open_via=ide_host_stdout
W1127 17:43:23.845802    3040 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:43:23.846917    3040 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:43:23.856554      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
W1127 17:44:23.844691    3761 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:44:23.845989    3761 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:44:23.845989      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
W1127 17:45:23.845942    3990 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:45:23.846499    3990 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:45:23.846499      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
I1127 17:45:46.146716    4086 login_telemetry.go:118] [auth-login] attempt=2 step=callback_received ms_to_callback=201893
I1127 17:45:46.781533    3375 login_telemetry.go:118] [auth-login] attempt=2 step=code_exchanged ms_code_exchanged=202529
I1127 17:45:46.782271    3375 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1127 17:45:46.782271    3375 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:45:46.782271    3375 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:45:46.782271    3375 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:45:46.782271    3375 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:45:46.782271    3375 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:45:46.782849    3375 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:45:47.907354    3375 http_helpers.go:787] URL: https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xe458b2854f50edab
I1127 17:45:47.909923    3375 login_telemetry.go:232] [auth-login] attempt=2 done browser_open_result=started browser_open_via=ide_host_stdout failure_kind=ineligible last_step=code_exchanged listener_mode=dual_stack ms_code_exchanged=202529 ms_to_callback=201893 ms_total=203657 outcome=error session_mode=loopback
I1127 17:45:48.676817    4106 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x56b67d98e1bcf1dc
I1127 17:46:19.399976    4162 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:46:19.399976    4162 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:46:19.399976    4162 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:46:19.472093    3312 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1127 17:46:19.472093    3312 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1127 17:46:19.472093    3312 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1127 17:46:19.472093    3312 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1127 17:46:19.835748    4162 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xfbd06ca2c15d8e23
I1127 17:46:19.846058    4162 auth_status_telemetry.go:81] [auth-status] ms=613 reason=other rpc=get_auth_status valid=false
I1127 17:46:20.872653    4201 login_telemetry.go:118] [auth-login] attempt=4 step=started
I1127 17:46:20.873165    4215 login_telemetry.go:118] [auth-login] attempt=4 step=listener_bound listener_mode=dual_stack session_mode=loopback
W1127 17:46:20.875376    4203 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:46:20.875886    4203 errorreport.go:282] error getting token source: You are not logged into Antigravity.
W1127 17:46:20.876543    4203 cache.go:169] Cache(userInfo): Singleflight refresh failed: failed to get load code assist response: error getting token source: You are not logged into Antigravity.
E1127 17:46:20.876543    4203 errorreport.go:282] failed to get load code assist response: error getting token source: You are not logged into Antigravity.
I1127 17:46:20.880022    4215 login_telemetry.go:118] [auth-login] attempt=4 step=browser_open_requested browser_open_result=started browser_open_via=ide_host_stdout
I1127 17:46:23.845768      47 model_configs.go:234] Auth mode is unspecified, skipping fetchAvailableModels and returning empty response
W1127 17:46:23.845768    4128 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:46:23.845768    4128 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:46:23.846282      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
W1127 17:47:23.845692    4439 cache.go:169] Cache(loadCodeAssistResponse): Singleflight refresh failed: error getting token source: You are not logged into Antigravity.
E1127 17:47:23.846225    4439 errorreport.go:282] error getting token source: You are not logged into Antigravity.
E1127 17:47:23.846225      47 errorreport.go:282] Failed to poll ListExperiments: error getting token source: You are not logged into Antigravity.
