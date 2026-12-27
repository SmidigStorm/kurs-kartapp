@REQ-2 @road-user
Feature: Report an incident
  A road user puts a dot on the map and writes what happened there.

  @REQ-2.1
  Rule: A report belongs to the place that the person selected on the map

    @REQ-2.1.1
    Example: Ola reports an obstruction
      Given Ola has the map open
      When he selects "Sinsenkrysset" on the map
      And he reports an "Obstruction" with the description "Tree across the road"
      Then he sees a dot for "Obstruction" at "Sinsenkrysset"

    @REQ-2.1.2
    Example: Ola cancels
      Given Ola has selected "Sinsenkrysset" on the map
      When he cancels the report
      Then there is no dot at "Sinsenkrysset"
      And no incident is saved

  @REQ-2.2
  Rule: A report must have a type and a description

    @REQ-2.2.1
    Example: The description is empty
      Given Ola has selected "Sinsenkrysset" on the map
      When he tries to report an "Obstruction" with no description
      Then he is told that the description is missing
      And no incident is saved

    @REQ-2.2.2
    Example: The type is not selected
      Given Ola has selected "Sinsenkrysset" on the map
      When he tries to report "Tree across the road" with no type
      Then he is told that the type is missing
      And no incident is saved

  @REQ-2.3
  Rule: A saved report stays

    @REQ-2.3.1
    Example: The map is opened again
      Given Ola has reported an "Obstruction" at "Sinsenkrysset"
      When he opens the map again
      Then he sees a dot for "Obstruction" at "Sinsenkrysset"
