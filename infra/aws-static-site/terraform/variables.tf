variable "project_name" {
  description = "Project name, used for tags and naming."
  type        = string
  default     = "gremlins-site"
}

variable "aws_region" {
  description = "AWS region for the S3 bucket and Route53 records."
  type        = string
  default     = "eu-west-2"
}

variable "bucket_name" {
  description = "Globally-unique name for the private S3 origin bucket."
  type        = string
}

variable "domain_name" {
  description = "Primary site domain, e.g. gremlins.io."
  type        = string
}

variable "aliases" {
  description = "Additional CNAME aliases served by the distribution (e.g. www.)."
  type        = list(string)
  default     = []
}

variable "default_root_object" {
  description = "Default object served at /."
  type        = string
  default     = "index.html"
}

variable "price_class" {
  description = "CloudFront price class. PriceClass_100 = NA + EU only (cheapest sensible)."
  type        = string
  default     = "PriceClass_100"
}

variable "hosted_zone_id" {
  description = "Route53 hosted zone ID for the domain."
  type        = string
}

variable "tags" {
  description = "Extra tags merged onto every resource."
  type        = map(string)
  default     = {}
}
