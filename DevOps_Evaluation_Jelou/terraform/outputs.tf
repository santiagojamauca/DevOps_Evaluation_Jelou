output "alb_dns" {
  value = aws_lb.this.dns_name
}
output "ecr_repo_url" {
  value = aws_ecr_repository.app.repository_url
}
