# GitOps Manifests

Helm chart (`charts/platform-app`) and ArgoCD `Application` manifests live here.
ArgoCD watches this directory so CI image-tag updates trigger automated rollouts without giving GitHub Actions cluster credentials.
