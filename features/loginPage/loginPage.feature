@LoginPage @Regression @smoke
Feature: SauceDemo login validation

    Background:
        Given user is on the login page

    Scenario Outline: Verify login for each user type
        When user enters "<usernameEnv>" as username
        And user enters "<passwordEnv>" as password
        And user click the "Login" button
        Then login result should be "<expectedResult>"

        Examples:
            | usernameEnv          | passwordEnv          | expectedResult                                      |
            | STANDARD_USERNAME    | STANDARD_PASSWORD    | Products                                            |
            | LOCKEDOUT_USERNAME   | LOCKEDOUT_PASSWORD   | Epic sadface: Sorry, this user has been locked out. |
            | PROBLEM_USERNAME     | PROBLEM_PASSWORD     | Products                                            |
            | PERFORMANCE_USERNAME | PERFORMANCE_PASSWORD | Products                                            |
            | ERROR_USERNAME       | ERROR_PASSWORD       | Products                                            |
            | VISUAL_USERNAME      | VISUAL_PASSWORD      | Products                                            |
            |                      |                      | Epic sadface: Username is required                  |

#⌥⇧F — Format Document== for allignment of the code snippet.