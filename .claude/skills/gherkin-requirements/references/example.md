# One requirement, written badly and written well

The same content twice. Read the bad one, find the faults, then compare.

## Badly

```gherkin
Feature: Loans and reservations
  As a member
  I want to borrow and reserve items
  So that I can read them

  Scenario: Borrowing
    Given I am logged in as a user
    And I have some loans
    When I click "Borrow" on an item
    And I confirm the dialog
    Then it works
    When I try to borrow too many items
    Then I see an error

  Scenario Outline: Reservations
    Given a user
    When <action>
    Then <result>

    Examples:
      | action             | result          |
      | reserves an item   | it is reserved  |
      | reserves too many  | it is refused   |
```

The faults:

- **CAP-2**: "Loans and reservations" is two capabilities. A library can lend with no reservations.
- **CAP-5**: a user story under the name.
- **RULE-1**: no rule. The reader cannot see what is required: how many loans is "too many"?
- **EX-2**: "a user", "some loans", "too many items" are not data.
- **EX-5**: the names "Borrowing" and "Reservations" say nothing about the case.
- **EX-6**: "it works" and "I see an error" cannot be checked.
- **STEP-1**, **STEP-4**: two `When` and a second round in one scenario.
- **STEP-5**: a click and a dialog.
- **STEP-6**: "I".
- **OUT-2**: whole steps in placeholders.

## Well

Two files. This is the first.

```gherkin
@REQ-1
Feature: Borrow an item
  A member takes an item home for a period.

  Background:
    Given Kari Nordmann is a member with a valid member card

  @REQ-1.1
  Rule: A member can have at most five loans at a time

    Example: The fifth loan is accepted
      Given Kari has 4 loans
      When Kari borrows "The Left Hand of Darkness"
      Then Kari has 5 loans

    Example: The sixth loan is refused
      Given Kari has 5 loans
      When Kari borrows "The Left Hand of Darkness"
      Then the loan is refused
      And Kari sees the message "You already have five loans."

  @REQ-1.2
  Rule: The loan period depends on the kind of item

    Scenario Outline: The due date is <days> days after the loan for a <kind>
      When Kari borrows a <kind> on 02.11.2026
      Then the due date is <due>

      Examples:
        | kind     | days | due        |
        | book     | 28   | 30.11.2026 |
        | game     | 14   | 16.11.2026 |
        | new film | 7    | 09.11.2026 |
```

What makes it good:

- One capability (CAP-1), named with a verb and an object (LANG-6). Reservations are a file of their own.
- Each rule is a sentence with its limit, and a subject expert can say "true" or "false" to it.
- Each example has a named person and the values that the rule needs, and no others. The title of the
  book is the one value that is there only to make the story easy to read (EX-3).
- The examples for the limit of five stand on each side of the limit: the fifth loan is accepted and the
  sixth is refused (EX-4).
- The outline changes only values, and the step text still says what happens.
- The dates are right: 02.11.2026 plus 28 days is 30.11.2026.
