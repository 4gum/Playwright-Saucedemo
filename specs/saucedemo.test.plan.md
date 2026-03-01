# Saucedemo Web App Test Plan

## Application Overview

This test plan covers the end-to-end functional, negative, and edge case testing for the Saucedemo web application (https://www.saucedemo.com/). It includes login, product browsing, cart, checkout, and logout scenarios for all user types, as well as error handling and validation.

## Test Scenarios

### 1. Authentication & Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login with valid user (standard_user)

**File:** `tests/auth/valid-login.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed with username and password fields.

2. Enter username 'standard_user' and password 'secret_sauce'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: User is redirected to the inventory page.

#### 1.2. Login with locked_out_user

**File:** `tests/auth/locked-out-user.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Enter username 'locked_out_user' and password 'secret_sauce'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: Error message: 'Epic sadface: Sorry, this user has been locked out.'

#### 1.3. Login with problem_user

**File:** `tests/auth/problem-user.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Enter username 'problem_user' and password 'secret_sauce'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: User is redirected to the inventory page (may experience UI issues).

#### 1.4. Login with performance_glitch_user

**File:** `tests/auth/performance-glitch-user.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Enter username 'performance_glitch_user' and password 'secret_sauce'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: User is redirected to the inventory page (may experience delay).

#### 1.5. Login with invalid credentials

**File:** `tests/auth/invalid-credentials.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Enter username 'invalid_user' and password 'wrong_password'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: Error message: 'Epic sadface: Username and password do not match any user in this service'

#### 1.6. Login with empty credentials

**File:** `tests/auth/empty-credentials.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Leave both fields empty and click Login.


    - expect: Error message: 'Epic sadface: Username is required'

#### 1.7. Login with only username

**File:** `tests/auth/empty-password.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Enter username 'standard_user' and leave password empty.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: Error message: 'Epic sadface: Password is required'

#### 1.8. Login with only password

**File:** `tests/auth/empty-username.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/


    - expect: Login page is displayed.

2. Leave username empty and enter password 'secret_sauce'.


    - expect: Fields accept input.

3. Click the Login button.


    - expect: Error message: 'Epic sadface: Username is required'

### 2. Product & Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add product to cart

**File:** `tests/cart/add-to-cart.spec.ts`

**Steps:**

1. Login as 'standard_user'.


    - expect: User is redirected to inventory page.

2. Click 'Add to cart' for 'Sauce Labs Backpack'.


    - expect: Cart icon updates to show 1 item.

#### 2.2. View cart contents

**File:** `tests/cart/view-cart.spec.ts`

**Steps:**

1. Login as 'standard_user' and add 'Sauce Labs Backpack' to cart.


    - expect: Cart icon shows 1 item.

2. Click the cart icon.


    - expect: Cart page displays 'Sauce Labs Backpack' with correct price and quantity.

#### 2.3. Remove product from cart

**File:** `tests/cart/remove-from-cart.spec.ts`

**Steps:**

1. Login as 'standard_user', add 'Sauce Labs Backpack' to cart, and go to cart page.


    - expect: Cart page displays item.

2. Click 'Remove' next to the product.


    - expect: Product is removed from cart. Cart is empty.

### 3. Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 3.1. Complete checkout with valid data

**File:** `tests/checkout/checkout-happy-path.spec.ts`

**Steps:**

1. Login as 'standard_user', add 'Sauce Labs Backpack' to cart, and go to cart page.


    - expect: Cart page displays item.

2. Click 'Checkout'.


    - expect: Checkout information page is displayed.

3. Enter First Name, Last Name, and Zip/Postal Code.


    - expect: Fields accept input.

4. Click 'Continue'.


    - expect: Overview page is displayed with order summary.

5. Click 'Finish'.


    - expect: Thank you page is displayed with confirmation message.

#### 3.2. Checkout with missing information

**File:** `tests/checkout/checkout-missing-info.spec.ts`

**Steps:**

1. Login as 'standard_user', add product to cart, and go to checkout information page.


    - expect: Checkout information page is displayed.

2. Leave one or more fields empty and click 'Continue'.


    - expect: Error message is displayed indicating required fields.

### 4. Logout & Navigation

**Seed:** `tests/seed.spec.ts`

#### 4.1. Logout from inventory page

**File:** `tests/nav/logout.spec.ts`

**Steps:**

1. Login as 'standard_user'.


    - expect: User is on inventory page.

2. Open the side menu and click 'Logout'.


    - expect: User is redirected to login page.

#### 4.2. Logout after checkout

**File:** `tests/nav/logout-after-checkout.spec.ts`

**Steps:**

1. Login as 'standard_user', complete a checkout, and open the side menu.


    - expect: User is on checkout complete page.

2. Click 'Logout'.


    - expect: User is redirected to login page.
