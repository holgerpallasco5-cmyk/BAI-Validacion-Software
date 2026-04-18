Feature: Gestión de Préstamos en la BAI
  Como estudiante registrado en la base de datos institucional
  Quiero solicitar un libro mediante la aplicación móvil
  Para que el sistema robotizado lo entregue rápidamente

  Scenario: Entrega exitosa de un libro solicitado
    Given que el usuario se identifica con su huella dactilar
    And el libro "Clean Code" está disponible en la estantería móvil
    When el usuario solicita el libro desde la aplicación
    Then el sistema debe entregar el libro en la zona de entrega
    And el tiempo de espera debe ser menor a 3 minutos