import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "meta_retrieve": {
    "accessPath": [
      "metaRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/meta/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get API metadata"
  },
  "ability_list": {
    "accessPath": [
      "abilityList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/ability/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List abilities",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "ability_retrieve": {
    "accessPath": [
      "abilityRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/ability/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get ability",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "berry_list": {
    "accessPath": [
      "berryList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List berries",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "berry_retrieve": {
    "accessPath": [
      "berryRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a berry",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "berry_firmness_list": {
    "accessPath": [
      "berryFirmnessList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry-firmness/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List berry firmness",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "berry_firmness_retrieve": {
    "accessPath": [
      "berryFirmnessRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry-firmness/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get berry by firmness",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "berry_flavor_list": {
    "accessPath": [
      "berryFlavorList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry-flavor/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List berry flavors",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "berry_flavor_retrieve": {
    "accessPath": [
      "berryFlavorRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/berry-flavor/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get berries by flavor",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "characteristic_list": {
    "accessPath": [
      "characteristicList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/characteristic/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List characteristics",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "characteristic_retrieve": {
    "accessPath": [
      "characteristicRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/characteristic/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get characteristic",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "contest_type_list": {
    "accessPath": [
      "contestTypeList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/contest-type/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List contest types",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "contest_type_retrieve": {
    "accessPath": [
      "contestTypeRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/contest-type/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get contest type",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "contest_effect_list": {
    "accessPath": [
      "contestEffectList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/contest-effect/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List contest effects",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "contest_effect_retrieve": {
    "accessPath": [
      "contestEffectRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/contest-effect/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get contest effect",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "egg_group_list": {
    "accessPath": [
      "eggGroupList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/egg-group/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List egg groups",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "egg_group_retrieve": {
    "accessPath": [
      "eggGroupRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/egg-group/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get egg group",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "encounter_method_list": {
    "accessPath": [
      "encounterMethodList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-method/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List encounter methods",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "encounter_method_retrieve": {
    "accessPath": [
      "encounterMethodRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-method/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get encounter method",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "encounter_condition_list": {
    "accessPath": [
      "encounterConditionList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-condition/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List encounter conditions",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "encounter_condition_retrieve": {
    "accessPath": [
      "encounterConditionRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-condition/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get encounter condition",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "encounter_condition_value_list": {
    "accessPath": [
      "encounterConditionValueList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-condition-value/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List encounter condition values",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "encounter_condition_value_retrieve": {
    "accessPath": [
      "encounterConditionValueRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/encounter-condition-value/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get encounter condition value",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "evolution_chain_list": {
    "accessPath": [
      "evolutionChainList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-chain/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List evolution chains",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "evolution_chain_retrieve": {
    "accessPath": [
      "evolutionChainRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-chain/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get evolution chain",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "evolution_trigger_list": {
    "accessPath": [
      "evolutionTriggerList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-trigger/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List evolution triggers",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "evolution_trigger_retrieve": {
    "accessPath": [
      "evolutionTriggerRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-trigger/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get evolution trigger",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "evolution_variable_list": {
    "accessPath": [
      "evolutionVariableList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-variable/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List evolution variables",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "evolution_variable_retrieve": {
    "accessPath": [
      "evolutionVariableRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/evolution-variable/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get evolution variable",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "generation_list": {
    "accessPath": [
      "generationList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/generation/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List genrations",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "generation_retrieve": {
    "accessPath": [
      "generationRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/generation/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get genration",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "gender_list": {
    "accessPath": [
      "genderList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/gender/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List genders",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "gender_retrieve": {
    "accessPath": [
      "genderRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/gender/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get gender",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "growth_rate_list": {
    "accessPath": [
      "growthRateList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/growth-rate/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List growth rates",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "growth_rate_retrieve": {
    "accessPath": [
      "growthRateRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/growth-rate/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get growth rate",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "item_list": {
    "accessPath": [
      "itemList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List items",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "item_retrieve": {
    "accessPath": [
      "itemRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get item",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "item_category_list": {
    "accessPath": [
      "itemCategoryList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-category/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List item categories",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "item_category_retrieve": {
    "accessPath": [
      "itemCategoryRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-category/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get item category",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "item_attribute_list": {
    "accessPath": [
      "itemAttributeList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-attribute/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List item attributes",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "item_attribute_retrieve": {
    "accessPath": [
      "itemAttributeRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-attribute/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get item attribute",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "item_fling_effect_list": {
    "accessPath": [
      "itemFlingEffectList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-fling-effect/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List item fling effects",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "item_fling_effect_retrieve": {
    "accessPath": [
      "itemFlingEffectRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-fling-effect/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get item fling effect",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "item_pocket_list": {
    "accessPath": [
      "itemPocketList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-pocket/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List item pockets",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "item_pocket_retrieve": {
    "accessPath": [
      "itemPocketRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/item-pocket/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get item pocket",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "currency_list": {
    "accessPath": [
      "currencyList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/currency/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List currencies",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "currency_retrieve": {
    "accessPath": [
      "currencyRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/currency/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get currency",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "language_list": {
    "accessPath": [
      "languageList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/language/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List languages",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "language_retrieve": {
    "accessPath": [
      "languageRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/language/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get language",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "location_list": {
    "accessPath": [
      "locationList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/location/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List locations",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "location_retrieve": {
    "accessPath": [
      "locationRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/location/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get location",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "location_area_list": {
    "accessPath": [
      "locationAreaList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/location-area/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List location areas",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "location_area_retrieve": {
    "accessPath": [
      "locationAreaRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/location-area/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get location area",
    "parameterDescriptions": {
      "id": "A unique integer value identifying this location area."
    }
  },
  "machine_list": {
    "accessPath": [
      "machineList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/machine/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List machines",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "machine_retrieve": {
    "accessPath": [
      "machineRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/machine/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get machine",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_list": {
    "accessPath": [
      "moveList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List moves",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_retrieve": {
    "accessPath": [
      "moveRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_ailment_list": {
    "accessPath": [
      "moveAilmentList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-ailment/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move meta ailments",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_ailment_retrieve": {
    "accessPath": [
      "moveAilmentRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-ailment/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move meta ailment",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_battle_style_list": {
    "accessPath": [
      "moveBattleStyleList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-battle-style/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move battle styles",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_battle_style_retrieve": {
    "accessPath": [
      "moveBattleStyleRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-battle-style/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move battle style",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_category_list": {
    "accessPath": [
      "moveCategoryList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-category/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move meta categories",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_category_retrieve": {
    "accessPath": [
      "moveCategoryRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-category/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move meta category",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_damage_class_list": {
    "accessPath": [
      "moveDamageClassList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-damage-class/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move damage classes",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_damage_class_retrieve": {
    "accessPath": [
      "moveDamageClassRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-damage-class/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move damage class",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_learn_method_list": {
    "accessPath": [
      "moveLearnMethodList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-learn-method/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move learn methods",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_learn_method_retrieve": {
    "accessPath": [
      "moveLearnMethodRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-learn-method/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move learn method",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "move_target_list": {
    "accessPath": [
      "moveTargetList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-target/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List move targets",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "move_target_retrieve": {
    "accessPath": [
      "moveTargetRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/move-target/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get move target",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "nature_list": {
    "accessPath": [
      "natureList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/nature/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List natures",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "nature_retrieve": {
    "accessPath": [
      "natureRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/nature/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get nature",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pal_park_area_list": {
    "accessPath": [
      "palParkAreaList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pal-park-area/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pal park areas",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pal_park_area_retrieve": {
    "accessPath": [
      "palParkAreaRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pal-park-area/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pal park area",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokedex_list": {
    "accessPath": [
      "pokedexList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokedex/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokedex",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokedex_retrieve": {
    "accessPath": [
      "pokedexRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokedex/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokedex",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_list": {
    "accessPath": [
      "pokemonList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemon",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_retrieve": {
    "accessPath": [
      "pokemonRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_color_list": {
    "accessPath": [
      "pokemonColorList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-color/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemon colors",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_color_retrieve": {
    "accessPath": [
      "pokemonColorRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-color/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon color",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_form_list": {
    "accessPath": [
      "pokemonFormList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-form/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemon forms",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_form_retrieve": {
    "accessPath": [
      "pokemonFormRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-form/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon form",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_habitat_list": {
    "accessPath": [
      "pokemonHabitatList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-habitat/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemom habitas",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_habitat_retrieve": {
    "accessPath": [
      "pokemonHabitatRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-habitat/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemom habita",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_shape_list": {
    "accessPath": [
      "pokemonShapeList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-shape/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemon shapes",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_shape_retrieve": {
    "accessPath": [
      "pokemonShapeRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-shape/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon shape",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_species_list": {
    "accessPath": [
      "pokemonSpeciesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-species/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokemon species",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokemon_species_retrieve": {
    "accessPath": [
      "pokemonSpeciesRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon-species/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon species",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokeathlon_stat_list": {
    "accessPath": [
      "pokeathlonStatList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokeathlon-stat/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List pokeathlon stats",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "pokeathlon_stat_retrieve": {
    "accessPath": [
      "pokeathlonStatRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokeathlon-stat/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokeathlon stat",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "region_list": {
    "accessPath": [
      "regionList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/region/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List regions",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "region_retrieve": {
    "accessPath": [
      "regionRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/region/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get region",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "stat_list": {
    "accessPath": [
      "statList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/stat/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List stats",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "stat_retrieve": {
    "accessPath": [
      "statRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/stat/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get stat",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "super_contest_effect_list": {
    "accessPath": [
      "superContestEffectList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/super-contest-effect/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List super contest effects",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results."
    }
  },
  "super_contest_effect_retrieve": {
    "accessPath": [
      "superContestEffectRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/super-contest-effect/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get super contest effect",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "type_list": {
    "accessPath": [
      "typeList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/type/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List types",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "type_retrieve": {
    "accessPath": [
      "typeRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/type/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get types",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "version_list": {
    "accessPath": [
      "versionList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/version/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List versions",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "version_retrieve": {
    "accessPath": [
      "versionRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/version/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get version",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "version_group_list": {
    "accessPath": [
      "versionGroupList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/version-group/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "q"
    ],
    "description": "List version groups",
    "parameterDescriptions": {
      "limit": "Number of results to return per page.",
      "offset": "The initial index from which to return the results.",
      "q": "> Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/)\nCase-insensitive query applied on the `name` property. "
    }
  },
  "version_group_retrieve": {
    "accessPath": [
      "versionGroupRetrieve"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/version-group/{id}/",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get version group",
    "parameterDescriptions": {
      "id": "This parameter can be a string or an integer."
    }
  },
  "pokemon_encounters_list": {
    "accessPath": [
      "pokemonEncountersList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/pokemon/{pokemon_id}/encounters",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "pokemon_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get pokemon encounter",
    "parameterDescriptions": {
      "pokemon_id": "A unique integer value identifying the Pokémon."
    }
  }
} satisfies ToolRuntimeMetadataMap;
