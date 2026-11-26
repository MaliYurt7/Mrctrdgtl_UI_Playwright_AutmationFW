@ProductCheckout @smoke @Regression
Feature:Product Check out journey


    Background:
        Given user is on the login page

    @checkout2Products
    Scenario Outline: verify that users can access the main page
        When user enters "<usernameEnv>" as username
        And user enters "<passwordEnv>" as password
        And user click the "Login" button
        And user should navigate to the "Products" page

        When users adds the highest priced product to the cart

        # When user adds the following products to cart
        #     | productName              | actualPrice |
        #     | Sauce Labs Bolt T-Shirt  | $15.99      |
        #     | Sauce Labs Fleece Jacket | $49.99      |

        And user should see number 1 on  the shopping card link
         Then click the shopping cart link
         Then user should navigate to the "Your Cart" page
         Then 1 products should be displayed on the "Your Cart" page
        And user click the "Checkout" button
        Then user should navigate to the "Checkout: Your Information" page
        Then user enters the following details
            | FirstName      | Micheal |
            | LastName       | Tyson   |
            | Zip/PostalCode | ST1 4EX |
        And user click the "Continue" button
        Then user should navigate to the "Checkout: Overview" page
        Then 1 products should be displayed on the "Checkout: Overview" page
        Then the total price should be Item total: "$49.99"
        And user click the "Finish" button
        Then user should navigate to the "Checkout: Complete!" page
        Then user should see the "Thank you for your order!" message
        Then user click the "Back Home" button
        And user should navigate to the "Products" page
        Then user should see 6 "Add to cart" button

        Examples:
            | usernameEnv       | passwordEnv       | 
            | STANDARD_USERNAME | STANDARD_PASSWORD | 


    @otherProdouctNotSeen
    Scenario Outline: Other products are not in the cart when only the highest priced product is added
        When user enters "<usernameEnv>" as username
        And user enters "<passwordEnv>" as password
        And user click the "Login" button
        And user should navigate to the "Products" page

        When users adds the highest priced product to the cart

        And user should see number 1 on  the shopping card link
        Then click the shopping cart link
        Then user should navigate to the "Your Cart" page
        Then 1 products should be displayed on the "Your Cart" page

        Then the cart should not contain the following products
            | Sauce Labs Backpack               |
            | Sauce Labs Bolt T-Shirt           |
            | Sauce Labs Onesie                 |
            | Sauce Labs Bike Light             |
            | Test.allTheThings() T-Shirt (Red) |
        Examples:
            | usernameEnv       | passwordEnv       |
            | STANDARD_USERNAME | STANDARD_PASSWORD |
