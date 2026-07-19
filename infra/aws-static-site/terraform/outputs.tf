output "bucket_name" {
  description = "Private S3 bucket holding the built site."
  value       = aws_s3_bucket.site.id
}

output "cloudfront_distribution_id" {
  description = "Distribution ID — use for cache invalidation after each deploy."
  value       = aws_cloudfront_distribution.site.id
}

output "cloudfront_domain_name" {
  description = "CloudFront-assigned domain (the alias target)."
  value       = aws_cloudfront_distribution.site.domain_name
}

output "site_url" {
  description = "Primary site URL."
  value       = "https://${var.domain_name}"
}

output "acm_certificate_arn" {
  description = "Validated ACM certificate ARN."
  value       = aws_acm_certificate_validation.site.certificate_arn
}
