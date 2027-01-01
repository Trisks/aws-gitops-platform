# Terraform (AWS Infrastructure)

Provisions (`ap-southeast-2` — Sydney):
- Custom VPC (`10.0.0.0/16`) across 2 AZs (2 Public Subnets, 2 Private Subnets, Internet Gateway, 1× NAT Gateway)
- Amazon ECR (`platform-app`, immutable tags, scan-on-push, AES-256, lifecycle policy keeping last 10 images)
- GitHub Actions OIDC Provider + least-privilege IAM Role (`repo:Trisks/aws-gitops-platform:ref:refs/heads/main`, ECR push-only)
- Amazon EKS Cluster (Day 3)

> Remote state is stored in an externally bootstrapped, private, versioned, AES-256 encrypted S3 bucket with native Terraform S3 lockfile (`use_lockfile = true`).
