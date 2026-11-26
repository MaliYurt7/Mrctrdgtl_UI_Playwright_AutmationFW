@ProductPage @Regression @smoke
Feature: Product Page testing

    Background:
        Given user is on the login page

 @ClearProcessOnProductPage
    Scenario Outline: Verify that users should be able to click all the products without any restriction
        When user enters "<usernameEnv>" as username
        And user enters "<passwordEnv>" as password
        And user click the "Login" button
        And user should navigate to the "Products" page
        Then user adds the following product to cart successfully
            | productName             |
            | Sauce Labs Bolt T-Shirt |

        Examples:
            | usernameEnv    | passwordEnv    |
            | ERROR_USERNAME | ERROR_PASSWORD |
