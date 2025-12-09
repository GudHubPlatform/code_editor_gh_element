const CodeMirror = require('../../node_modules/codemirror/lib/codemirror.js');

require('./code_editor.scss');

require('../../node_modules/codemirror/lib/codemirror.css');
require('../../node_modules/codemirror/theme/monokai.css');
require('../../node_modules/codemirror/mode/javascript/javascript.js');
require('../../node_modules/codemirror/mode/htmlmixed/htmlmixed.js');

angular.module('ghCodeEditorModule', [])

.directive('ghCodeFile', ['fileManager', '$compile', function (fileManager, $compile) {
  return {
    replace: false,
    restrict: 'E',
    scope: {
      ghModel :'=',
      fieldModel: '=',
      appId: '@',
      itemId: '@',
      mode: '@'
    },
    controller: ['$scope', '$element', function ($scope, $element) {
      $scope.bufferModel = {};

      if(!$scope.fieldModel.data_model.save_file){
        $scope.bufferModel.field_value = $scope.ghModel;
        $scope.$watch('bufferModel', function (newValue, oldValue) {
            if( newValue.field_value !== oldValue.field_value && newValue.field_value ){
              $scope.ghModel = newValue.field_value;
          }          
        }, true);
        
        // ---- RENDER CODE EDITOR -----
        renderCodeEditor()

      }else{
        fileManager.downloadFileFromString($scope.appId, $scope.ghModel).then(function(file) {
          $scope.bufferModel.field_value = file.data;
        
          $scope.$watch('bufferModel', function (newValue, oldValue) {
            if( newValue.field_value !== oldValue.field_value && newValue.field_value ){
              var file = {
                format: 'html',
                source: $scope.bufferModel.field_value,
                file_name: 'document',
                extension: 'html',
                app_id: $scope.appId,
                item_id: $scope.itemId,
                element_id: $scope.fieldModel.element_id
              };
  
              if($scope.ghModel){
                fileManager.updateFileFromString($scope.bufferModel.field_value, $scope.ghModel, file.file_name, file.extension).then(function(result) {});
              } else {
                fileManager.uploadFileFromString(file).then(function(result) {
                  $scope.ghModel = result.file_id;
                });
              }
            }
          }, true);
          // ---- RENDER CODE EDITOR -----
          renderCodeEditor()
        });
      }
      function renderCodeEditor(){
        let templateString = '<gh-code-editor model="bufferModel" destination-property="field_value" mode="{{mode}}" theme="{{fieldModel.data_model.theme}}" editable="{{fieldModel.settings.editable}}"></gh-code-editor>';
        let linkFn = $compile(templateString);
        let newScope = $scope.$new(false);

        angular.element($element[0].querySelector(".gh-code-file-container")).append(linkFn(newScope));
      }
    }],
    template: `<div class="gh-code-file-container"></div>`
  }
}])

.directive('ghCodeEditor', [function () {
  return {
    replace: true,
    restrict: 'E',
    scope: {
      model:'=',
      destinationProperty: '@',
      mode: '@',
      theme: '@',
      editable: '@'
    },
    link: function (scope, elem) {
      let arrProps = scope.destinationProperty.split('.');
      let lastObj = {};
      let lastProp = '';
      let myCodeMirror = null;
      
      arrProps.reduce((obj, prop, index) => {
        if(!obj[prop]){
          obj[prop] = {};
        }

        lastObj = obj;
        lastProp = prop;

        if(index == arrProps.length - 1){
          lastObj[lastProp] = typeof lastObj[lastProp] !== 'object' ? lastObj[lastProp] : '';
        }

        return obj[prop];
      }, scope.model);

      setTimeout(function () {
        myCodeMirror = CodeMirror(elem[0], {
          value: lastObj[lastProp] || '',
          extraKeys: {'Ctrl-Space' : 'autocomplete'},
          lineNumbers: true,
          readOnly: !+scope.editable,
          mode: scope.mode,
          theme: scope.theme ? scope.theme : 'default'
        });

        myCodeMirror.on('blur', function(cm) {
          lastObj[lastProp] = cm.getValue();
          scope.$apply();
        });
      }, 0);
    }
  }
}]);
