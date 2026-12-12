@HomeLoanPrepayment
Feature: Home Loan Prepayment Calculator

  Background:
    Given user is on the home loan calculators page

  @FunctionalTesting @TC_05_01 @Positive
  Scenario: Calculate home loan prepayment with valid details
    When user selects the Pre-Payment calculator
    And user selects a bank
    And user enters valid loan details
    And user selects a payment option
    And user clicks Calculate
    Then prepayment calculation should be displayed

  @FunctionalTesting @TC_05_02 @Negative
  Scenario: Enter invalid loan amount
    When user selects the Pre-Payment calculator
    And user enters an invalid loan amount
    And user clicks Calculate
    Then loan amount validation message should be displayed

  @FunctionalTesting @TC_05_03 @Functional
  Scenario: Select different banks for prepayment calculation
    When user selects the Pre-Payment calculator
    And user selects a different bank
    Then selected bank details should be displayed

  @FunctionalTesting @TC_05_04 @Functional
  Scenario: Select payment options
    When user selects the Pre-Payment calculator
    And user selects Foreclosure
    Then Foreclosure should be selected
    When user selects One time Payment
    Then One time Payment should be selected

  @FunctionalTesting @TC_05_05 @Positive
  Scenario: Update installments paid and calculate savings
    When user selects the Pre-Payment calculator
    And user enters valid loan details
    And user changes the installments paid
    And user clicks Calculate
    Then updated prepayment calculation should be displayed
