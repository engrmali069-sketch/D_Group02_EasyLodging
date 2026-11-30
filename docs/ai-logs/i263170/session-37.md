I1126 18:57:46.784061      36 server.go:2787] Starting language server process with pid 3056
I1126 18:57:46.784582      36 workflow_python.go:21] run_workflow Python: interpreter "", embedded true
I1126 18:57:46.786153      36 server.go:2846] Language server version: 2.35.2
I1126 18:57:46.786673      36 server.go:1328] Language server will attempt to listen on host localhost
I1126 18:57:46.794500      36 server.go:1343] Language server listening on random port at 52418 for HTTPS (gRPC)
I1126 18:57:46.795012      36 server.go:1351] Language server listening on random port at 52416 for HTTP
I1126 18:57:46.797798      36 auth_provider.go:1532] [AuthProvider] SetWIFProvider called with wifProvider: ""
I1126 18:57:46.797798      36 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1126 18:57:46.797798      36 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1126 18:57:46.797798      36 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1126 18:57:46.816059     123 store_client.go:714] summary store: starting background reconciliation (trigger=empty_on_open)
I1126 18:57:46.816059     123 store_client.go:743] summary store: reconcile func returned 0 records, skipping
W1126 18:57:46.822093      36 defaults.go:712] failed to get cs path: cs path /usr/bin/cs invalid
I1126 18:57:46.822093      36 manager.go:162] Creating trajectory store manager with proto store and SQLite store
I1126 18:57:47.211830     186 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1126 18:57:47.212357     186 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:47.212357     186 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1126 18:57:47.212357     186 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:47.212357     186 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1126 18:57:47.212357     186 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:47.212357     186 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1126 18:57:47.241817      36 server.go:2349] Serving UI bundle from embedded assets
I1126 18:57:47.242336     157 server.go:5202] Auth succeeded, refreshing features and managers
I1126 18:57:47.243912      36 server.go:4660] Wrote hub discovery file: C:\Users\hp\.gemini\antigravity\daemon\hub_52416.json
I1126 18:57:47.243912      36 server.go:4243] initialized server successfully in 459.4829ms
I1126 18:57:48.066882      31 auth_provider.go:1476] [AuthProvider] SetProjectID called with projectID: ""
I1126 18:57:48.066882      31 auth_provider.go:1484] [AuthProvider] SetLocation called with location: ""
I1126 18:57:48.066882      31 auth_provider.go:1492] [AuthProvider] SetUserTier called with userTier: "", tierDisplayName: ""
I1126 18:57:48.220638      38 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0xe4c24bb5d58b464e
I1126 18:57:48.655806      31 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x5dfe2798366cf313
I1126 18:57:48.919758      31 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist Trace: 0x1435b2254221fbaa
I1126 18:57:48.993219     117 http_helpers.go:787] URL: https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels Trace: 0x9d218b01793556ba
I1126 18:57:49.104876     157 server.go:5221] State refresh took 1862ms
I1126 18:57:49.104876     186 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1126 18:57:49.104876     157 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 18:57:49.105566     186 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.105566     157 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 18:57:49.106100     157 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 18:57:49.106100     157 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 18:57:49.106100     186 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1126 18:57:49.106100     186 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1126 18:57:49.106100     157 server.go:5266] Retroactive projects migration enabled: true
I1126 18:57:49.106649     186 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.106649     186 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1126 18:57:49.106649     186 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.106649     186 manager.go:95] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is disabled, skipping entirely
I1126 18:57:49.120839     307 auth_status_telemetry.go:58] [auth-status] rpc=has_auth_token has_token=true
I1126 18:57:49.144701     157 projects_migration.go:567] Projects migration already started or completed, skipping
I1126 18:57:49.145363      62 reconcile_summaries.go:94] [Summaries] reconcile checked 0 conversations, restored 0, cached 0, skipped 0, dropped 0, cancelled false in 0ms (resident: 0 -> 0)
I1126 18:57:49.145981     290 server.go:5237] [RemoteControl] Subscription callback triggered.
I1126 18:57:49.145981     157 profiler.go:231] Continuous pprof profiling is disabled.
I1126 18:57:49.145981     263 manager.go:98] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] is enabled
I1126 18:57:49.146519     290 server.go:5240] [RemoteControl] RemoteControlEnabled value: false
I1126 18:57:49.146519     263 manager.go:107] Migration [MIGRATION_ID_SANITY_CHECK_PROJECT_URIS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.146519     290 server.go:6395] [RemoteControl] CLI launched without --remote-control, staying disconnected
I1126 18:57:49.146519     263 manager.go:98] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] is enabled
I1126 18:57:49.146519     290 server.go:6069] [RemoteControl] Resolved proxyServerURL: ""
I1126 18:57:49.147043     263 manager.go:107] Migration [MIGRATION_ID_PLUGIN_ENABLEMENT] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.147043     263 manager.go:98] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] is enabled
I1126 18:57:49.147574     263 manager.go:107] Migration [MIGRATION_ID_BUILTIN_SIDECARS_TO_PLUGINS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.147574     263 manager.go:95] Migration [MIGRATION_ID_LIN_BUILTIN_TO_MARKETPLACE] is disabled, skipping entirely
I1126 18:57:49.147574     263 manager.go:98] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] is enabled
I1126 18:57:49.147574     263 manager.go:107] Migration [MIGRATION_ID_ADOPT_BWG_INSTALLS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.148104     263 manager.go:95] Migration [MIGRATION_ID_GDRIVE_BUILTIN_PLUGIN] is disabled, skipping entirely
I1126 18:57:49.148104     263 manager.go:98] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] is enabled
I1126 18:57:49.148104     263 manager.go:107] Migration [MIGRATION_ID_RESET_MAGIC_WORKSPACE_VCS] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.148104     263 manager.go:98] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] is enabled
I1126 18:57:49.148656     263 manager.go:107] Migration [MIGRATION_ID_SPLIT_SCIENCE_PLUGIN] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.148656     263 manager.go:98] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] is enabled
I1126 18:57:49.148967     263 manager.go:107] Migration [MIGRATION_ID_PERMISSION_GRANTS_V2] already has status MIGRATION_STATUS_COMPLETED, skipping
I1126 18:57:49.189212     386 auth_status_telemetry.go:81] [auth-status] rpc=get_auth_status valid=true
