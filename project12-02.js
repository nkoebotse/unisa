"use strict";
/*    JavaScript 7th Edition
      Chapter 12
      Project 12-02

      Project to convert between celsius and fahrenheit
      Author: Nkoebotse Elliot Sekgobela
      Date: 2025-08-12

      Filename: project12-02.js
*/

// Convert Celsius to Fahrenheit
$("#cValue").change(function () {
    let celsius = $(this).val();
    let fahrenheit = (1.8 * celsius) + 32;
    $("#fValue").val(fahrenheit.toFixed(0));
});

// Convert Fahrenheit to Celsius
$("#fValue").change(function () {
    let fahrenheit = $(this).val();
    let celsius = (fahrenheit - 32) / 1.8;
    $("#cValue").val(celsius.toFixed(0));
});
