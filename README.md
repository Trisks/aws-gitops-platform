# gcp-gitops-platform

Production-style cloud-native platform reference built with **Terraform + GCP (VPC, Cloud NAT, Artifact Registry, Workload Identity OIDC, GKE) + Helm + ArgoCD + Prometheus/Grafana**.

> **Repo layout note:** Kept as a monorepo for portfolio readability. In a multi-team production org, `terraform/` and `gitops/` would be split into separate repositories with independent RBAC and branch protection.

## Architecture

```
Developer push
   │
   ▼
GitHub Actions (Keyless OIDC via GCP Workload Identity Federation)
   ├── Builds immutable multi-stage container image
   ├── Pushes to GCP Artifact Registry
   └── Updates Helm image tag in gitops/
          │
          ▼
ArgoCD (in GKE) ── watches gitops/ ──▶ Syncs Helm chart to GKE
                                            │
                                            ▼
                     GCP VPC (Private Subnet + Cloud NAT)
                     ├── GKE Cluster (Pods, HPA, NetworkPolicy, RBAC)
                     ├── PostgreSQL (expand-and-contract migrations)
                     └── kube-prometheus-stack (Prometheus + Grafana)
```

## Directory Structure

- `app/` — Lightweight Go HTTP service designed to test cloud-native lifecycles (`/healthz`, `/readyz`, `/work`, `/items`, `/metrics`, graceful `SIGTERM` shutdown, non-root distroless image).
- `gitops/` — Helm chart (`values-local.yaml`, `values-prod.yaml`) and ArgoCD `Application` manifests.
- `terraform/` — GCP infrastructure as code (GCS remote state, VPC, Private Subnet, Cloud NAT, Artifact Registry, Workload Identity Federation, GKE).
- `loadtest/` — `k6` load testing scripts to validate HPA autoscaling and zero-downtime rolling updates.

## Roadmap

- **Day 1 (Local `k3d`):** Go app + Helm chart (`PodDisruptionBudget`, `preStop`, probes, security context) + local `k6` load test (HPA + graceful `SIGTERM` rolling update).
- **Day 2 (GCP + Terraform):** GCS remote state, VPC, Private Subnet, Cloud NAT, Artifact Registry, Workload Identity Federation (OIDC), Billing Budget alerts.
- **Day 3 (GKE + ArgoCD + Observability):** Provision GKE via Terraform, deploy ArgoCD + `kube-prometheus-stack` (Grafana/Prometheus/Alertmanager webhook).
- **Day 4 (GitOps CI/CD + DevSecOps):** GitHub Actions OIDC with `gitleaks`, `Trivy`, and `Infracost` → Artifact Registry → ArgoCD auto-sync.
- **Day 5 (Load & Chaos Drills):** Live `k6` load test, expand-and-contract DB migration under load, node-drain test, NetworkPolicy, RBAC, and blameless postmortems (`docs/postmortems/`).
- **Day 6 (Teardown & Polish):** Verify clean `terraform destroy` and document results.
