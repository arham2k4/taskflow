output "public_ip" {
  description = "Elastic IP of the server"
  value       = aws_eip.taskflow.public_ip
}

output "ssh_command" {
  description = "SSH command to log in"
  value       = "ssh -i terraform/${var.key_name}.pem ubuntu@${aws_eip.taskflow.public_ip}"
}

output "app_url" {
  description = "Frontend URL"
  value       = "http://${aws_eip.taskflow.public_ip}:3000"
}