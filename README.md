# aws-gitops-platform

Production-style cloud-native platform reference built with **Terraform + AWS (VPC, Public/Private Subnets, NAT Gateway, ECR, IAM OIDC, EKS) + Helm + ArgoCD + Prometheus/Grafana**.

> **Repo layout note:** Kept as a monorepo for portfolio readability. In a multi-team production org, `terraform/` and `gitops/` would be split into separate repositories with independent RBAC and branch protection.

## Architecture

```
Developer push
   │
   ▼
GitHub Actions (Keyless OIDC via AWS IAM OIDC Provider)
   ├── Builds immutable multi-stage container image
   ├── Pushes to Amazon ECR (immutable tags + scan on push)
   └── Updates Helm image tag in gitops/
          │
          ▼
ArgoCD (in EKS) ── watches gitops/ ──▶ Syncs Helm chart to EKS
                                            │
                                            ▼
                     AWS VPC (Public/Private Subnets + NAT Gateway)
                     ├── EKS Cluster (Private Nodes, HPA, NetworkPolicy, RBAC)
                     ├── PostgreSQL (expand-and-contract migrations)
                     └── kube-prometheus-stack (Prometheus + Grafana)
```

## Directory Structure

- `app/` — Lightweight Go HTTP service designed to test cloud-native lifecycles (`/healthz`, `/readyz`, `/work`, `/items`, `/metrics`, graceful `SIGTERM` shutdown, non-root distroless image).
- `gitops/` — Helm chart (`values-local.yaml`, `values-prod.yaml`) and ArgoCD `Application` manifests.
- `terraform/` — AWS infrastructure as code (S3 remote state with native lockfile, VPC, Public/Private Subnets, NAT Gateway, ECR, GitHub Actions OIDC IAM Role, EKS).
- `loadtest/` — `k6` load testing scripts to validate HPA autoscaling and zero-downtime rolling updates.

## Roadmap

- **Day 1 (Local `k3d`):** Go app + Helm chart (`PodDisruptionBudget`, `preStop`, probes, security context) + local `k6` load test (HPA + graceful `SIGTERM` rolling update).
- **Day 2 (AWS + Terraform Base):** S3 remote state (versioned, encrypted, public-access blocked, native S3 lockfile), ECR (immutable tags + lifecycle policy), GitHub Actions OIDC IAM Role (branch-scoped), VPC (2 AZs, Public/Private Subnets, IGW, 1× NAT Gateway), verified clean `terraform destroy`.
- **Day 3 (EKS + ArgoCD + Observability):** Provision EKS via Terraform, deploy ArgoCD + `kube-prometheus-stack` (Grafana/Prometheus/Alertmanager webhook).
- **Day 4 (GitOps CI/CD + DevSecOps):** GitHub Actions OIDC with `gitleaks`, `Trivy`, and `Infracost` → Amazon ECR → ArgoCD auto-sync.
- **Day 5 (Load & Chaos Drills):** Live `k6` load test, expand-and-contract DB migration under load, node-drain test, NetworkPolicy, RBAC, and blameless postmortems (`docs/postmortems/`).
- **Day 6 (Teardown & Polish):** Verify clean `terraform destroy` and document results.
