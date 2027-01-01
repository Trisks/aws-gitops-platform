variable "aws_region" {
  description = "AWS Region for all resources"
  type        = string
  default     = "ap-southeast-2"
}

variable "project_name" {
  description = "Short project prefix for naming and tagging"
  type        = string
  default     = "platform"
}

variable "environment" {
  description = "Deployment environment (dev, staging, prod)"
  type        = string
  default     = "dev"
}

variable "github_repo" {
  description = "Github Repository allowe dto assume the CI/CD build role (owner/repo"
  type        = string
  default     = "Trisks/aws-gitops-platform"
}
