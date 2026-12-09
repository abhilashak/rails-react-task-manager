# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
User.destroy_all
user = User.create!(email: 'admin@example.com', password: "password123", password_confirmation: "password123")
puts "==== Admin user created: #{user.email}"

[
  {title: 'Audit current landing pages', description: 'Your tool or format (Excel, Google Sheets, CSV, JSON, SQL, or a specific app)', status: 0},
  {title: 'Draft new wireframes', description: '• How many rows you want and any custom columns (like budget, tags, or dependencies)
', status: 1},
  {title: 'Finalize email campaign copy', description: '• Browse multi-project datasets with timelines and budgets on the Excel Sample Data Download Page.
', status: 2},
  {title: 'Set up analytics tracking', description: '• Download ready-made layouts for daily, weekly, and project tracking from the Free To-Do Lists & Task Tracker Templates Collection.
', status: 0},
  {title: 'Fix login token refresh bug', description: '• Grab practice spreadsheets and sales data from the Excel Sample Data Practice Guide.
', status: 1}
].each {|t| user.tasks.create!(t)}

puts "==== Tasks created for admin user: #{user.tasks.count}"