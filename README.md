# Agentic PQC-DB — Complete System Flowchart
### Post-Quantum Cryptography Database with AI-Powered Autonomous Security

> **Pitch Document** · Architecture, Data Flow & Feature Reference  

---

## 1. Executive Overview

**Agentic PQC-DB** is a self-defending database system that combines **Post-Quantum Cryptography (PQC)** with an **Agentic AI security layer**. The system autonomously detects threats across both the *data access layer* and the *network layer*, then responds in real-time by escalating encryption strength — without human intervention.

| Pillar | Technology |
|---|---|
| Quantum-Safe Encryption | CRYSTALS-Kyber (512 / 768 / 1024) via `liboqs` |
| Symmetric Encryption | AES-256-GCM |
| Hybrid Mode | KYBER-1024 + AES-256 (strongest tier) |
| Threat Detection | Multi-Class Random Forest (55-feature vector) |
| Database | PostgreSQL with per-table master keys |
| Orchestration | Python multi-threaded job queue |

---

## 2. Top-Level Architecture

```mermaid
flowchart TD
    subgraph INPUTS["📥 Inputs"]
        AL[Access Logs\naccess_logs table]
        NT[Network Traffic\nnetwork_traffic table]
    end

    subgraph AI["🧠 AI Observer Layer"]
        DM[Data Monitor\nrealtime_monitor_fixed.py]
        NM[Network Monitor\nnetwork_monitor.py]
        FE[Feature Engineering\n55-feature extraction]
        RF[Random Forest Model\nMulti-Class: NORMAL/MEDIUM/HIGH/CRITICAL]
    end

    subgraph BRIDGE["🔗 Cross-Layer Bridge\ncross_layer_bridge.py"]
        N2D[Network → Data\ntrigger_data_reencryption]
        D2N[Data → Network\ntrigger_network_rotation]
    end

    subgraph ORCH["⚙️ Orchestrator Layer"]
        DE[Decision Engine\ndecision_engine.py]
        JQ[Job Queue\njob_queue_manager.py]
        WK[Worker Threads\nworker.py]
    end

    subgraph NET["🌐 Network Responders\nnetwork_responders.py"]
        BLK[block_ip]
        THR[throttle_ip]
        RKY[quantum_rekey]
        RRT[traffic_reroute]
    end

    subgraph DATA["🗄️ Data Layer"]
        DB[(PostgreSQL)]
        QE[QuantumEncryptionManager\nquantum_encryption.py]
        KE[KeyEncryption\nkey_encryption.py]
        TK[table_keys\nPer-table Master Keys]
    end

    AL --> DM
    NT --> NM
    DM --> FE --> RF
    NM --> FE
    RF -->|threat_score| DE
    RF -->|anomaly alert| BRIDGE

    BRIDGE --> N2D --> JQ
    BRIDGE --> D2N --> NET

    DE --> JQ
    JQ --> WK
    WK --> QE
    QE --> KE
    KE --> TK
    TK --> DB
    WK --> DB

    NET --> DB
```

---

## 3. Data Layer

### 3.1 Database Schema

```mermaid
erDiagram
    sensitive_data {
        UUID data_id PK
        VARCHAR owner_id
        BYTEA data_content
        VARCHAR encryption_algorithm
        VARCHAR table_name
        JSONB encryption_metadata
        TIMESTAMP created_at
    }
    table_keys {
        VARCHAR table_name PK
        BYTEA master_key_encrypted
        VARCHAR algorithm
        TIMESTAMP last_rotated
    }
    access_logs {
        SERIAL log_id PK
        VARCHAR accessed_by
        TIMESTAMP access_time
        VARCHAR access_type
        BIGINT data_volume
        TEXT query_pattern
        FLOAT threat_score
        BOOLEAN is_anomaly
    }
    alerts {
        SERIAL alert_id PK
        VARCHAR username
        FLOAT threat_score
        VARCHAR access_type
        BIGINT data_volume
        TIMESTAMP timestamp
        BOOLEAN resolved
    }
    reencryption_queue {
        UUID job_id PK
        UUID data_id
        VARCHAR from_algorithm
        VARCHAR to_algorithm
        INTEGER priority
        VARCHAR status
        JSONB metadata
    }
    network_traffic {
        SERIAL log_id PK
        INET source_ip
        INET dest_ip
        VARCHAR protocol
        BIGINT bytes_sent
        INTEGER packets_sent
        INTEGER port
        VARCHAR attack_type
    }
    network_alerts {
        SERIAL alert_id PK
        INET source_ip
        FLOAT threat_score
        JSONB details
        TIMESTAMP timestamp
    }
    ip_blocklist {
        INET ip PK
        TIMESTAMP expires_at
        INTEGER hit_count
        TEXT reason
    }
    rekey_log {
        SERIAL id PK
        INET ip
        VARCHAR algorithm
        FLOAT threat_score
        VARCHAR session_fingerprint
    }
    cross_layer_events {
        SERIAL id PK
        VARCHAR source_layer
        VARCHAR target_layer
        FLOAT threat_score
        VARCHAR action
        JSONB details
    }
    decision_log {
        SERIAL decision_id PK
        VARCHAR username
        UUID data_id
        FLOAT threat_score
        VARCHAR threat_level
        VARCHAR action
    }

    sensitive_data }o--|| table_keys : "table_name"
    reencryption_queue }o--|| sensitive_data : "data_id"
    alerts ||--o{ access_logs : "username"
```

### 3.2 Encryption Stack

```mermaid
flowchart LR
    RAW[Raw Data\nbytes] -->|encrypt_aes_gcm| ENC[AES-256-GCM\nEncrypted Blob]
    ENC -->|stored as| DB[(sensitive_data\ndata_content BYTEA)]

    MK[32-byte Master Key\nos.urandom] -->|KeyEncryption\nencrypt_key| EMK[Encrypted Master Key\nIV+TAG+CIPHERTEXT]
    EMK -->|stored as| TK[(table_keys\nmaster_key_encrypted BYTEA)]

    PWD[KEY_ENCRYPTION_PASSWORD\nenv variable] -->|PBKDF2-SHA256\n100,000 iterations| DRV[Derived 256-bit Key]
    DRV --> KE[KeyEncryption class]
    KE -->|wraps/unwraps| MK
```

### 3.3 Quantum Encryption Algorithms

| Algorithm | Key Size | Ciphertext | Use Case |
|---|---|---|---|
| `KYBER-512` | 800 B pub | 768 B | Low-risk baseline |
| `KYBER-768` | 1184 B pub | 1088 B | Medium threat response |
| `KYBER-1024` | 1568 B pub | 1568 B | High threat response |
| `HYBRID-AES-KYBER` | KYBER-1024 + AES-256 | Combined | Critical threat — strongest |

**Files:** `quantum_encryption.py`, `encryption_helper.py`, `key_encryption.py`, `verify_kyber.py`

---

## 4. AI Observer Layer

### 4.1 Data Monitor Flow

```mermaid
flowchart TD
    A[access_logs table\nnew rows every 5s] --> B[check_new_logs\nrealtime_monitor_fixed.py]
    B --> C[FeatureExtractor55\nfeature_extractor_55.py]
    C --> D{55-Feature Vector}

    D --> E[Multi-Class\nRandom Forest Model\nautoencoder_model/\nrandom_forest_multiclass.pkl]
    E --> F[predict_proba\n4 classes]

    F --> G[Threat Score Calculation\n0.60×P_MEDIUM +\n0.75×P_HIGH +\n0.95×P_CRITICAL]

    G --> H{Score Threshold}
    H -->|score > 0.5| I[ANOMALY DETECTED\ncreate_alert in alerts table]
    H -->|score ≤ 0.5| J[NORMAL\nlog only]

    I --> K[update_threat_score\naccess_logs.threat_score]
```

### 4.2 Feature Engineering (55 Features)

| Group | Features | Count |
|---|---|---|
| **Time** | hour_sin/cos, dow_sin/cos, is_weekend, is_business_hours, unusual_hour, late_night | 8 |
| **User** | user_encoded, role_encoded, access_count, access_last_10, time_since_last, hours_since_last, first_access_today | 7 |
| **Volume** | log_volume, volume_zscore, zscore_category, volume_ratio×2, volume_spike, extreme_volume, volume_category, volume_avg×4, volume_std×4 | 16 |
| **Algorithm** | algorithm_encoded, algorithm_strength, is_quantum_safe, is_hybrid, is_classical, targets_classical | 6 |
| **Access Pattern** | access_type_encoded, is_export, query_length, query_complexity, query_risk, has_select_all, has_where, has_union, has_information_schema, has_encryption, targets_sensitive_tables, minute_of_hour, second_of_minute, perfect_timing, downgrade_attempt | 15 |
| **Security** | sensitivity_norm, is_high_sensitivity, sensitivity_1-5 | 7 |
| **Rolling** | time_diff_mean, time_diff_std, access_regularity | 3 |

**Total: 55 features** · **File:** `feature_engineering.py`, `feature_extractor_55.py`

### 4.3 Network Monitor Flow

```mermaid
flowchart TD
    A[network_traffic table\nnew rows] --> B[NetworkMonitor\ncheck_new_logs]
    B --> C[extract_features\n6 network features]
    C --> D[Random Forest\nrandom_forest.pkl\n+ scaler.pkl]

    D --> E[predict_proba\nNORMAL/MEDIUM/HIGH/CRITICAL]
    E --> F[Weighted Threat Score\nsame formula as data layer]

    F --> G{is_anomaly?\npredicted_class >= 1}
    G -->|Yes| H[create_alert\nnetwork_alerts table]
    G -->|No| I[log only]

    H --> J[NetworkResponders\nexecute_action]
    J --> K{Threat Level}
    K -->|CRITICAL ≥0.80| L[block_ip\nip_blocklist]
    K -->|HIGH ≥0.65| M[throttle_ip\n5 pkts/sec]
    K -->|MEDIUM ≥0.55| N[quantum_rekey\nKYBER-768 session]
    K -->|LOW| O[traffic_reroute\nquantum VPN]
```

**Network Feature Vector (6 features):** packet_size, flow_duration, bytes_sent, packets_sent, port, protocol_encoded

**Files:** `network_monitor.py`, `network_responders.py`, `network_watch.py`, `realtime_monitor_fixed.py`

---

## 5. Cross-Layer Bridge

The **Cross-Layer Bridge** (`cross_layer_bridge.py`) is the system's most critical integration point. It enables **bidirectional threat propagation** between the network and data layers.

```mermaid
flowchart LR
    subgraph NET_LAYER["🌐 Network Layer"]
        NM2[Network Monitor\ndetects attack from IP]
        NA[network_alerts]
    end

    subgraph BRIDGE["🔗 Cross-Layer Bridge"]
        T_N2D[trigger_data_reencryption\nsource_ip → find users → create jobs]
        T_D2N[trigger_network_rotation\nusername → find IP → block/throttle]
        PMT[proactive_threat_mitigation\nhourly scan for persistent threats]
    end

    subgraph DATA_LAYER["🗄️ Data Layer"]
        DM2[Data Monitor\ndetects CRITICAL from user]
        RA[alerts table]
    end

    subgraph LOG["📋 Audit"]
        CLE[(cross_layer_events\nsource_layer, target_layer,\nthreat_score, action)]
    end

    NM2 -->|attack from source_ip| T_N2D
    T_N2D -->|lookup access_logs\nWHERE ip_address = source_ip| T_N2D
    T_N2D -->|create reencryption_queue\njobs for affected users| RA
    T_N2D --> CLE

    DM2 -->|CRITICAL threat_score ≥ 0.80| T_D2N
    T_D2N -->|lookup access_logs\nWHERE accessed_by = username| T_D2N
    T_D2N -->|block_ip / throttle_ip| NET_LAYER
    T_D2N --> CLE

    PMT -->|every hour| T_D2N
```

### Cross-Layer Action Map

| Source | Trigger | Action on Target |
|---|---|---|
| Network → Data | Attack IP detected | Find users by IP → Re-encrypt all their data |
| Data → Network | CRITICAL threat (≥0.80) | Find user's IP → Block/throttle IP |
| Data → Network | HIGH threat (≥0.65) | Throttle IP at 5 pkts/sec for 30 min |
| Data → Network | MEDIUM threat (≥0.55) | Rate-limit IP at 10 pkts/sec for 15 min |
| Network → Data | Traffic rerouted | Trigger re-encryption with CRITICAL priority |

---

## 6. Orchestrator Layer

### 6.1 Orchestrator Architecture

```mermaid
flowchart TD
    ORC[Orchestrator\nstart_orchestrator.py]

    ORC --> ALT[monitor_alerts\nmain thread loop\nevery 5s]
    ORC --> WK1[Worker Thread 1\nworker.py]
    ORC --> WK2[Worker Thread 2\nworker.py]

    ALT --> AQ[alerts table\nWHERE resolved = false]
    AQ --> DE[Decision Engine\ndecision_engine.py]
    DE --> TS{threat_score\nthreshold}

    TS -->|≥ 0.80 CRITICAL| J1[create_user_jobs\nall user data → HYBRID-AES-KYBER\npriority=10]
    TS -->|≥ 0.65 HIGH| J2[create_job\nsingle data → KYBER-1024\npriority=8]
    TS -->|≥ 0.55 MEDIUM| J3[create_job\nsingle data → KYBER-768\npriority=5]
    TS -->|< 0.55| J4[LOG_ONLY\nno job created]

    J1 --> RQ[(reencryption_queue)]
    J2 --> RQ
    J3 --> RQ

    RQ -->|get_next_job\npriority DESC| WK1
    RQ -->|get_next_job\npriority DESC| WK2

    WK1 --> ENC[perform_reencryption\nworker.py process_job]
    WK2 --> ENC

    ENC --> SD[(sensitive_data\nupdate data_content +\nencryption_algorithm)]
    ENC --> RL[(reencryption_log)]
```

### 6.2 Decision Engine Logic

```mermaid
flowchart TD
    SCORE[threat_score\n0.0 → 1.0] --> L{classify}

    L -->|0.00-0.50| INFO[🟢 INFO\nLOG_ONLY\ncooldown: 2h]
    L -->|0.50-0.55| LOW[🟡 LOW\nNOTIFY\ncooldown: 1h]
    L -->|0.55-0.65| MED[🟠 MEDIUM\nRE_ENCRYPT_SINGLE → KYBER-768\ncooldown: 30min]
    L -->|0.65-0.80| HIGH[🔴 HIGH\nRE_ENCRYPT_SINGLE → KYBER-1024\ncooldown: 10min]
    L -->|0.80-1.00| CRIT[💀 CRITICAL\nRE_ENCRYPT_USER → HYBRID-AES-KYBER\n+ ROTATE TABLE KEYS\n+ CROSS-LAYER BLOCK\ncooldown: 5min]

    CRIT -->|rotate_table_key| TK2[UPDATE table_keys\nnew 32-byte master key\nfor all user tables]
    CRIT -->|cross_layer_bridge| NET2[trigger_network_rotation\nblock user IP]
```

### 6.3 Pattern Detection

The Decision Engine also detects **behavioral patterns** beyond single-event thresholds:

| Pattern | Condition | Action |
|---|---|---|
| **Repeated Attacker** | Same user: ≥3 MEDIUM+ events in 5 minutes | Escalate to RE_ENCRYPT_USER |
| **Contested Data** | Same data_id accessed by >3 different users | RE_ENCRYPT_SINGLE with priority boost |
| **Cooldown Guard** | Same user/data within cooldown window | LOG_ONLY (prevent action flooding) |

---

## 7. Worker Re-Encryption Flow

```mermaid
flowchart TD
    JOB[Job from reencryption_queue\njob_id, data_id, from_algorithm, to_algorithm] --> G1[Query sensitive_data\nJOIN table_keys ON table_name]

    G1 --> G2[Fetch master_key_encrypted\nBYTEA from table_keys]
    G2 --> G3[key_encryptor.decrypt_key\nAES-256-GCM unwrap]
    G3 --> MK2[32-byte plaintext master_key]

    MK2 --> DEC[decrypt_with_table_key\nAES-256-GCM decrypt\ndata_content]
    DEC --> PLAIN[Plaintext Data]

    PLAIN --> ALG{to_algorithm?}

    ALG -->|KYBER-512/768/1024| QE2[generate_keypair\noqs.KeyEncapsulation\nencap_secret → shared_secret\nencrypt_aes_gcm with shared_secret]
    ALG -->|HYBRID-AES-KYBER| HYB[generate_keypair KYBER-1024\n+ os.urandom AES key\nstore hybrid_info JSON metadata\nencrypt_with_table_key]

    QE2 --> UPD[UPDATE sensitive_data\ndata_content = new_encrypted\nencryption_algorithm = to_alg]
    HYB --> UPD

    UPD --> LOG2[INSERT reencryption_log\nfrom_alg, to_alg, worker_id, job_id]
    LOG2 --> DONE[complete_job\nstatus = COMPLETED]
```

---

## 8. Network Responder Actions

```mermaid
flowchart TD
    ACTION[execute_action\nNetworkResponders] --> T{action type}

    T -->|block_ip| BLK2[ip_blocklist upsert\nescalating duration:\n1h → 2h → 24h by hit_count\nnetwork_actions log]

    T -->|throttle_ip| THR2[throttled_ips in-memory dict\nrate_limit pkts/sec + expiry\nnetwork_actions log]

    T -->|quantum_rekey| RKY2[generate_keypair KYBER-768\nSHA-256 fingerprint\nCheck replay attack:\nSame fingerprint from different IP?\nIf yes → escalate to block_ip 24h\nElse → rekey_log insert]

    T -->|traffic_reroute| RRT2[reroute_directives insert\nvpn_tunnel = quantum-vpn-backup-1\nnetwork_actions log\nTrigger CrossLayerBridge\ntrigger_data_reencryption at 0.95 score]
```

---

## 9. Complete Data Flow (End-to-End)

```mermaid
sequenceDiagram
    participant USR as 👤 User / Attacker
    participant DB as 🗄️ PostgreSQL
    participant DM as 🧠 Data Monitor
    participant NM as 🌐 Network Monitor
    participant BRG as 🔗 Cross-Layer Bridge
    participant ORC as ⚙️ Orchestrator
    participant WKR as 🔨 Worker
    participant NET as 🛡️ Net Responder

    USR->>DB: access_logs INSERT (malicious query)
    USR->>DB: network_traffic INSERT (suspicious packet)

    DM->>DB: Poll access_logs every 5s
    DB-->>DM: new log rows
    DM->>DM: extract 55 features
    DM->>DM: Random Forest → threat_score = 0.85 (CRITICAL)
    DM->>DB: INSERT alerts (resolved=false)
    DM->>DB: UPDATE access_logs threat_score

    NM->>DB: Poll network_traffic every 3s
    DB-->>NM: new traffic rows
    NM->>NM: 6-feature extraction → RF → score = 0.90
    NM->>DB: INSERT network_alerts
    NM->>NET: execute_action(block_ip)
    NET->>DB: INSERT ip_blocklist

    BRG->>DB: trigger_data_reencryption(source_ip)
    BRG->>DB: find users by IP in access_logs
    BRG->>DB: INSERT reencryption_queue (KYBER-1024, priority=10)
    BRG->>DB: INSERT cross_layer_events

    ORC->>DB: Poll alerts every 5s
    DB-->>ORC: unresolved alert (score=0.85)
    ORC->>BRG: trigger_network_rotation (DATA→NETWORK)
    BRG->>NET: block_ip (CRITICAL score)
    ORC->>DB: INSERT reencryption_queue jobs (HYBRID-AES-KYBER)
    ORC->>DB: UPDATE alerts resolved=true

    WKR->>DB: get_next_job (priority DESC)
    DB-->>WKR: job (KYBER-768 → HYBRID-AES-KYBER)
    WKR->>DB: fetch sensitive_data + table_keys
    WKR->>WKR: decrypt master_key → decrypt data → re-encrypt HYBRID
    WKR->>DB: UPDATE sensitive_data (new ciphertext + algorithm)
    WKR->>DB: INSERT reencryption_log
    WKR->>DB: UPDATE reencryption_queue status=COMPLETED
```

---

## 10. Module Reference Map

### Backend Modules

| File | Class/Function | Role |
|---|---|---|
| `database.py` | `DatabaseManager` | PostgreSQL connection pool, context managers, table_keys CRUD |
| `quantum_encryption.py` | `QuantumEncryptionManager` | Kyber KEM wrap (liboqs), AES-GCM data encryption |
| `encryption_helper.py` | `encrypt_aes_gcm / decrypt_aes_gcm` | Low-level AES-256-GCM primitives |
| `key_encryption.py` | `KeyEncryption` | Wraps master keys with PBKDF2-derived AES key |
| `pqc_data_manager.py` | `PQCDataManager` | High-level API for inserting encrypted sensitive data |
| `verify_kyber.py` | — | Verification script: confirms real liboqs Kyber is active |

### AI Observer Modules

| File | Class/Function | Role |
|---|---|---|
| `realtime_monitor_fixed.py` | `AIRealtimeMonitor` | Data-layer monitor: polls access_logs, runs RF, creates alerts |
| `network_monitor.py` | `NetworkMonitor` | Network-layer monitor: polls network_traffic, runs RF |
| `feature_engineering.py` | `FeatureEngineer` | Full 55-feature pipeline for offline training |
| `feature_extractor_55.py` | `FeatureExtractor55` | Real-time 55-feature extraction for live inference |
| `network_responders.py` | `NetworkResponders` | block_ip, throttle_ip, quantum_rekey, traffic_reroute |
| `cross_layer_bridge.py` | `CrossLayerBridge` | Bidirectional threat propagation (network↔data) |
| `generate_network_traffic.py` | — | Synthetic network traffic generation for training |
| `generate_test_access.py` | — | Synthetic access log generation for training |
| `load_cic_pqc.py` | — | CIC-IDS dataset loader for network model training |

### Orchestrator Modules

| File | Class/Function | Role |
|---|---|---|
| `start_orchestrator.py` | `Orchestrator` | Main entry point: spawns workers, runs alert monitor loop |
| `decision_engine.py` | `DecisionEngine` | Classifies threat level, selects action & target algorithm |
| `job_queue_manager.py` | `JobQueueManager` | Creates/tracks re-encryption jobs in reencryption_queue |
| `worker.py` | `ReencryptionWorker` | Pulls jobs, performs actual decryption→re-encryption cycle |
| `orchestrator_api.py` | `OrchestratorAPI` | REST API interface for orchestrator status |

---

## 11. Encryption Algorithm Escalation Policy

```mermaid
flowchart LR
    A[AES-256\nClassical] -->|threat ≥ 0.55\nMEDIUM| B[KYBER-768\nPost-Quantum]
    B -->|threat ≥ 0.65\nHIGH| C[KYBER-1024\nStrongest PQ]
    C -->|threat ≥ 0.80\nCRITICAL| D[HYBRID-AES-KYBER\nKYBER-1024 + AES-256\nMaximum Security]

    style A fill:#f6c90e,color:#000
    style B fill:#3da35d,color:#fff
    style C fill:#e05252,color:#fff
    style D fill:#9b2335,color:#fff
```

> **No downgrade policy enforced:** Once data is encrypted at a higher level, the system never moves it to a weaker algorithm.

---

## 12. System Startup Sequence

```mermaid
flowchart TD
    S1[scripts/create_tables.py\nBootstrap all 10 DB tables] --> S2

    S2[setup_master_keys.py\nGenerate per-table Kyber master keys\nencrypt and store in table_keys] --> S3

    S3[verify_kyber.py\nConfirm real liboqs Kyber\ntest round-trip all 3 variants] --> S4

    S4[start_orchestrator.py\nInit: DecisionEngine + JobQueueManager\n+ CrossLayerBridge\nSpawn 2 worker threads] --> S5

    S5[realtime_monitor_fixed.py\nLoad Random Forest model\nBegin polling access_logs] --> S6

    S6[network_monitor.py\nLoad network RF model\nBegin polling network_traffic] --> LIVE

    LIVE[🟢 System Live\nFull autonomous threat detection\n& quantum re-encryption active]
```

---

## 13. Key Innovations & Differentiators

| Feature | Description |
|---|---|
| **Real PQC** | Uses actual CRYSTALS-Kyber via `liboqs` C library — not simulated |
| **Threat-Adaptive Encryption** | Automatically escalates encryption strength based on real-time ML threat scores |
| **Bidirectional Cross-Layer** | Network attacks trigger data re-encryption; data breaches trigger network blocks |
| **Pattern Detection** | Beyond single events — detects repeated-attacker and multi-user data-targeting patterns |
| **Key Replay Guard** | SHA-256 fingerprinting of Kyber public keys detects session replay attacks |
| **Auto-Retry Queue** | Failed re-encryption jobs automatically retried (up to 3 times, every 5 min) |
| **No-Downgrade Policy** | Algorithm strength can only increase — never weakened by the system |
| **Per-Table Master Keys** | Each logical table gets its own Kyber-protected master key, rotated on CRITICAL threats |

---

*Document generated from source code analysis of `agentic-pqc-db` repository.*  
*All modules, functions, and table schemas reflect the current implementation.*
