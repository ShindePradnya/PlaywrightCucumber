Feature: Login Functionality

Scenario: Successful Login
Given User must be on the Login Page
When User enters valid email and password
And User clicks on the login button
Then User should be redirected to the dashboard page


Scenario: Unsuccessful Login
Given User must be on the Login Page
When User enters invalid email and password
And User clicks on the login button
Then User should see an error message

Scenario: Unsuccessful Login with new email
Given User must be on the Login Page
When User enters a new email and password
And User clicks on the login button
Then User should see an error message about new email