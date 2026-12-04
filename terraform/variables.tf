variable "region" {
  description = "AWS region"
  type = string
  default = "ap-south-1"
  }

variable "instance_type" {
    description = "EC2 instance size"
    type = string
    default = "t3.small"
  }

variable "key_name" {
    description = "Name of the key pair to use for SSH access"
    type = string
    default = "taskflow-tf-key"
  }

variable "my_ip_cidr" {
    description = "Your public IP for SSH access, like 203.0.113.5/32"
    type = string
  }