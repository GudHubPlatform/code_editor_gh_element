require('./code_editor.js');


export default class CodeEditorData {
	constructor() {

	}
  getTemplate() {
    return {
      constructor: 'file',
      name: 'Code Editor',
      icon: 'code_editor',
      type: 'code_editor',
      model: {
        'field_id': 0,
        'field_name': 'Code Editor',
        'field_value': '',
        'data_id': 0,
        'data_type': 'code_editor',
        'file_name': '',
        data_model: {
          code_mode: 'htmlmixed',
          save_file: true,
          theme: 'default',
          interpretation: [{
            src: 'form',
            id: 'default',
            settings: {
              editable: 1,
              show_field_name: 1,
              show_field: 1
            }
          }]
        }
      }
    };

  }

  /*------------------------------- ACTION INTERPRETATION --------------------------------------*/
  getInterpretation(gudhub, value){
    return [{
      id: 'default',
      name: 'Default',
      content: ()=>
       '<gh-code-file gh-model="field_model.field_value" app-id="{{appId}}" item-id="{{itemId}}" field-model="field_model" mode="{{field_model.data_model.code_mode}}"></gh-code-file>'
    },{
      id:'value',
      name: 'Value',
      content: () => value
    }];
  }
  /*--------------------------  ACTION SETTINGS --------------------------------*/
  getSettings(scope) {
    return[{
      title: 'Options',
      type: 'general_setting',
      icon: 'menu',
      columns_list: [
        [{
          type: 'ghElement',
          property: 'data_model.code_mode',
          data_model: function () {
            return {
              field_name: 'Code Mode',
              name_space: 'code_mode',              									                                  
              data_model: {
                options: [{
                  name: 'HTML',
                  value: 'htmlmixed'
                }, {
                  name: 'JavaScript',
                  value: 'javascript'
                }],
              },
              data_type: 'text_opt'
            };
          }
        }]]
    }];
  }
}

//-- Export to angular environment
angular.module('codeEditorData', [])

/*=======================================================================================================*/
/*====================================  CODE EDITOR DATA   ==========================================*/
/*=======================================================================================================*/

.factory('code_editor', function($q) {
  const codeEditorData = new CodeEditorData();
  return {
    getTemplate: function () {
      return codeEditorData.getTemplate();
    },


    getSettings: function (scope) {
      return codeEditorData.getSettings(scope);
    },

    getInterpretation: function (gudhub, value) {
      return codeEditorData.getInterpretation(gudhub, value);
    },
    /*------------------------------- WINDOW HTML TEMPLATE --------------------------------------*/
    getWindowHTML: function(scope) {
      var deferred = $q.defer();

      deferred.resolve('');

      return deferred.promise;
    },

    /*------------------------------- ACTION SCOPE --------------------------------------*/
    getActionScope: function(scope) {},

    /*----------------------------- RUN ACTION -------------------------*/
    runAction: function(scope){
      return '';
    }
  };
});