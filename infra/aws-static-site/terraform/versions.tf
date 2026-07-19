terraform {
  required_version = ">= 1.7.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0.0"
    }
  }
}

# Default provider — S3 bucket, Route53 records.
provider "aws" {
  region = var.aws_region
}

# CloudFront viewer certificates must live in us-east-1, regardless of site region.
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"
}
