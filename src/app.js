var app = angular.module('homearApp', []);

// Define the controller
app.controller('HomeArController', function($scope, $timeout) {

      // The script logic you want to stop initially
      $scope.scrollTo = function(section1, section2) {
        scrollTo(section1, section2);  // calling the JavaScript function here
      };

});


