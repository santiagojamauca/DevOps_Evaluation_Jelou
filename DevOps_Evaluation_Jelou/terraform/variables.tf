variable "project" { type = string  default = "users-svc" }
variable "region"  { type = string  default = "us-east-1" }

variable "db_username" { type = string default = "appuser" }
variable "db_password" {
  type      = string
  sensitive = true
}

variable "app_image_tag" { type = string default = "latest" }
