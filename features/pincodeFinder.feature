@PincodeFinder
Feature: Magicbricks PIN Code Finder

  Background:
    Given user is on the PIN Code Finder page

  @FunctionalTesting @TC_03_01 @Positive @DataTable
  Scenario: Search PIN Code using valid location details
    When user searches using the following location details
      | State   | City      | Locality | ExpectedPincode | ExpectedPostOffice |
      | Gujarat | Ahmedabad | Sola     | 380060          | Sola               |
    Then corresponding post office details should be displayed

  @FunctionalTesting @TC_03_03 @Negative
  Scenario: Search without selecting any dropdown values
    When user leaves all PIN Code Finder dropdowns unselected
    And user clicks the Search button
    Then search should not be performed

  @FunctionalTesting @TC_03_04 @Positive
  Scenario: View more post office details
    When user searches for Gujarat, Ahmedabad, and Sola
    And user clicks View More on the post office result
    Then additional post office details should be displayed
