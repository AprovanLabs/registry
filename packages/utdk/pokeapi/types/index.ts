import type { AbilityDetail, BerryDetail, BerryFirmnessDetail, BerryFlavorDetail, CharacteristicDetail, ContestEffectDetail, ContestTypeDetail, CurrencyDetail, EggGroupDetail, EncounterConditionDetail, EncounterConditionValueDetail, EncounterMethodDetail, EvolutionChainDetail, EvolutionTriggerDetail, EvolutionVariableDetail, GenderDetail, GenerationDetail, GrowthRateDetail, ItemAttributeDetail, ItemCategoryDetail, ItemDetail, ItemFlingEffectDetail, ItemPocketDetail, LanguageDetail, LocationAreaDetail, LocationDetail, MachineDetail, MoveBattleStyleDetail, MoveDamageClassDetail, MoveDetail, MoveLearnMethodDetail, MoveMetaAilmentDetail, MoveMetaCategoryDetail, MoveTargetDetail, NatureDetail, PaginatedAbilitySummaryList, PaginatedBerryFirmnessSummaryList, PaginatedBerryFlavorSummaryList, PaginatedBerrySummaryList, PaginatedCharacteristicSummaryList, PaginatedContestEffectSummaryList, PaginatedContestTypeSummaryList, PaginatedCurrencySummaryList, PaginatedEggGroupSummaryList, PaginatedEncounterConditionSummaryList, PaginatedEncounterConditionValueSummaryList, PaginatedEncounterMethodSummaryList, PaginatedEvolutionChainSummaryList, PaginatedEvolutionTriggerSummaryList, PaginatedEvolutionVariableSummaryList, PaginatedGenderSummaryList, PaginatedGenerationSummaryList, PaginatedGrowthRateSummaryList, PaginatedItemAttributeSummaryList, PaginatedItemCategorySummaryList, PaginatedItemFlingEffectSummaryList, PaginatedItemPocketSummaryList, PaginatedItemSummaryList, PaginatedLanguageSummaryList, PaginatedLocationAreaSummaryList, PaginatedLocationSummaryList, PaginatedMachineSummaryList, PaginatedMoveBattleStyleSummaryList, PaginatedMoveDamageClassSummaryList, PaginatedMoveLearnMethodSummaryList, PaginatedMoveMetaAilmentSummaryList, PaginatedMoveMetaCategorySummaryList, PaginatedMoveSummaryList, PaginatedMoveTargetSummaryList, PaginatedNatureSummaryList, PaginatedPalParkAreaSummaryList, PaginatedPokeathlonStatSummaryList, PaginatedPokedexSummaryList, PaginatedPokemonColorSummaryList, PaginatedPokemonFormSummaryList, PaginatedPokemonHabitatSummaryList, PaginatedPokemonShapeSummaryList, PaginatedPokemonSpeciesSummaryList, PaginatedPokemonSummaryList, PaginatedRegionSummaryList, PaginatedStatSummaryList, PaginatedSuperContestEffectSummaryList, PaginatedTypeSummaryList, PaginatedVersionGroupSummaryList, PaginatedVersionSummaryList, PalParkAreaDetail, PokeapiMetaResponse, PokeathlonStatDetail, PokedexDetail, PokemonColorDetail, PokemonDetail, PokemonEncounterResponse, PokemonFormDetail, PokemonHabitatDetail, PokemonShapeDetail, PokemonSpeciesDetail, RegionDetail, StatDetail, SuperContestEffectDetail, TypeDetail, VersionDetail, VersionGroupDetail } from "./schemas.js";

export type PokeapiClient = {
  /**
   * Returns metadata about the current deployed version of the API, including the git commit hash, deploy date, and tag (if any).
   */
  metaRetrieve: () => Promise<PokeapiMetaResponse>;

  /**
   * Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.
   */
  abilityList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedAbilitySummaryList>;

  /**
   * Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.
   */
  abilityRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<AbilityDetail>;

  /**
   * Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.
   */
  berryList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedBerrySummaryList>;

  /**
   * Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.
   */
  berryRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<BerryDetail>;

  /**
   * Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.
   */
  berryFirmnessList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedBerryFirmnessSummaryList>;

  /**
   * Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.
   */
  berryFirmnessRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<BerryFirmnessDetail>;

  /**
   * Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.
   */
  berryFlavorList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedBerryFlavorSummaryList>;

  /**
   * Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.
   */
  berryFlavorRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<BerryFlavorDetail>;

  /**
   * Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.
   */
  characteristicList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedCharacteristicSummaryList>;

  /**
   * Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.
   */
  characteristicRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<CharacteristicDetail>;

  /**
   * Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.
   */
  contestTypeList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedContestTypeSummaryList>;

  /**
   * Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.
   */
  contestTypeRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ContestTypeDetail>;

  /**
   * Contest effects refer to the effects of moves when used in contests.
   */
  contestEffectList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedContestEffectSummaryList>;

  /**
   * Contest effects refer to the effects of moves when used in contests.
   */
  contestEffectRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ContestEffectDetail>;

  /**
   * Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.
   */
  eggGroupList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEggGroupSummaryList>;

  /**
   * Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.
   */
  eggGroupRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EggGroupDetail>;

  /**
   * Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.
   */
  encounterMethodList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEncounterMethodSummaryList>;

  /**
   * Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.
   */
  encounterMethodRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EncounterMethodDetail>;

  /**
   * Conditions which affect what pokemon might appear in the wild, e.g., day or night.
   */
  encounterConditionList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEncounterConditionSummaryList>;

  /**
   * Conditions which affect what pokemon might appear in the wild, e.g., day or night.
   */
  encounterConditionRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EncounterConditionDetail>;

  /**
   * Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.
   */
  encounterConditionValueList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEncounterConditionValueSummaryList>;

  /**
   * Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.
   */
  encounterConditionValueRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EncounterConditionValueDetail>;

  /**
   * Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.
   */
  evolutionChainList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedEvolutionChainSummaryList>;

  /**
   * Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.
   */
  evolutionChainRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EvolutionChainDetail>;

  /**
   * Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.
   */
  evolutionTriggerList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEvolutionTriggerSummaryList>;

  /**
   * Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.
   */
  evolutionTriggerRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EvolutionTriggerDetail>;

  /**
   * Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.
   */
  evolutionVariableList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedEvolutionVariableSummaryList>;

  /**
   * Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.
   */
  evolutionVariableRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<EvolutionVariableDetail>;

  /**
   * A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.
   */
  generationList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedGenerationSummaryList>;

  /**
   * A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.
   */
  generationRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<GenerationDetail>;

  /**
   * Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.
   */
  genderList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedGenderSummaryList>;

  /**
   * Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.
   */
  genderRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<GenderDetail>;

  /**
   * Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.
   */
  growthRateList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedGrowthRateSummaryList>;

  /**
   * Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.
   */
  growthRateRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<GrowthRateDetail>;

  /**
   * An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.
   */
  itemList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedItemSummaryList>;

  /**
   * An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.
   */
  itemRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ItemDetail>;

  /**
   * Item categories determine where items will be placed in the players bag.
   */
  itemCategoryList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedItemCategorySummaryList>;

  /**
   * Item categories determine where items will be placed in the players bag.
   */
  itemCategoryRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ItemCategoryDetail>;

  /**
   * Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".
   */
  itemAttributeList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedItemAttributeSummaryList>;

  /**
   * Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".
   */
  itemAttributeRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ItemAttributeDetail>;

  /**
   * The various effects of the move"Fling" when used with different items.
   */
  itemFlingEffectList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedItemFlingEffectSummaryList>;

  /**
   * The various effects of the move"Fling" when used with different items.
   */
  itemFlingEffectRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ItemFlingEffectDetail>;

  /**
   * Pockets within the players bag used for storing items by category.
   */
  itemPocketList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedItemPocketSummaryList>;

  /**
   * Pockets within the players bag used for storing items by category.
   */
  itemPocketRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<ItemPocketDetail>;

  /**
   * Currencies used to buy items.
   */
  currencyList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedCurrencySummaryList>;

  /**
   * Currencies used to buy items.
   */
  currencyRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<CurrencyDetail>;

  /**
   * Languages for translations of API resource information.
   */
  languageList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedLanguageSummaryList>;

  /**
   * Languages for translations of API resource information.
   */
  languageRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<LanguageDetail>;

  /**
   * Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.
   */
  locationList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedLocationSummaryList>;

  /**
   * Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.
   */
  locationRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<LocationDetail>;

  /**
   * Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.
   */
  locationAreaList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedLocationAreaSummaryList>;

  /**
   * Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.
   */
  locationAreaRetrieve: (input: {
    /** A unique integer value identifying this location area. */
    id: number;
  }) => Promise<LocationAreaDetail>;

  /**
   * Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.
   */
  machineList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedMachineSummaryList>;

  /**
   * Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.
   */
  machineRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MachineDetail>;

  /**
   * Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.
   */
  moveList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveSummaryList>;

  /**
   * Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.
   */
  moveRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveDetail>;

  /**
   * Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.
   */
  moveAilmentList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveMetaAilmentSummaryList>;

  /**
   * Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.
   */
  moveAilmentRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveMetaAilmentDetail>;

  /**
   * Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.
   */
  moveBattleStyleList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveBattleStyleSummaryList>;

  /**
   * Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.
   */
  moveBattleStyleRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveBattleStyleDetail>;

  /**
   * Very general categories that loosely group move effects.
   */
  moveCategoryList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveMetaCategorySummaryList>;

  /**
   * Very general categories that loosely group move effects.
   */
  moveCategoryRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveMetaCategoryDetail>;

  /**
   * Damage classes moves can have, e.g. physical, special, or non-damaging.
   */
  moveDamageClassList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveDamageClassSummaryList>;

  /**
   * Damage classes moves can have, e.g. physical, special, or non-damaging.
   */
  moveDamageClassRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveDamageClassDetail>;

  /**
   * Methods by which Pokémon can learn moves.
   */
  moveLearnMethodList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveLearnMethodSummaryList>;

  /**
   * Methods by which Pokémon can learn moves.
   */
  moveLearnMethodRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveLearnMethodDetail>;

  /**
   * Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.
   */
  moveTargetList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedMoveTargetSummaryList>;

  /**
   * Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.
   */
  moveTargetRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<MoveTargetDetail>;

  /**
   * Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.
   */
  natureList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedNatureSummaryList>;

  /**
   * Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.
   */
  natureRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<NatureDetail>;

  /**
   * Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.
   */
  palParkAreaList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPalParkAreaSummaryList>;

  /**
   * Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.
   */
  palParkAreaRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PalParkAreaDetail>;

  /**
   * A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.
   */
  pokedexList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokedexSummaryList>;

  /**
   * A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.
   */
  pokedexRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokedexDetail>;

  /**
   * Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.
   */
  pokemonList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonSummaryList>;

  /**
   * Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.
   */
  pokemonRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonDetail>;

  /**
   * Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.
   */
  pokemonColorList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonColorSummaryList>;

  /**
   * Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.
   */
  pokemonColorRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonColorDetail>;

  /**
   * Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.
   */
  pokemonFormList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonFormSummaryList>;

  /**
   * Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.
   */
  pokemonFormRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonFormDetail>;

  /**
   * Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.
   */
  pokemonHabitatList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonHabitatSummaryList>;

  /**
   * Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.
   */
  pokemonHabitatRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonHabitatDetail>;

  /**
   * Shapes used for sorting Pokémon in a Pokédex.
   */
  pokemonShapeList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonShapeSummaryList>;

  /**
   * Shapes used for sorting Pokémon in a Pokédex.
   */
  pokemonShapeRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonShapeDetail>;

  /**
   * A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.
   */
  pokemonSpeciesList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokemonSpeciesSummaryList>;

  /**
   * A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.
   */
  pokemonSpeciesRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokemonSpeciesDetail>;

  /**
   * Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.
   */
  pokeathlonStatList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedPokeathlonStatSummaryList>;

  /**
   * Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.
   */
  pokeathlonStatRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<PokeathlonStatDetail>;

  /**
   * A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.
   */
  regionList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedRegionSummaryList>;

  /**
   * A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.
   */
  regionRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<RegionDetail>;

  /**
   * Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.
   */
  statList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedStatSummaryList>;

  /**
   * Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.
   */
  statRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<StatDetail>;

  /**
   * Super contest effects refer to the effects of moves when used in super contests.
   */
  superContestEffectList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
  }) => Promise<PaginatedSuperContestEffectSummaryList>;

  /**
   * Super contest effects refer to the effects of moves when used in super contests.
   */
  superContestEffectRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<SuperContestEffectDetail>;

  /**
   * Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.
   */
  typeList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedTypeSummaryList>;

  /**
   * Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.
   */
  typeRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<TypeDetail>;

  /**
   * Versions of the games, e.g., Red, Blue or Yellow.
   */
  versionList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedVersionSummaryList>;

  /**
   * Versions of the games, e.g., Red, Blue or Yellow.
   */
  versionRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<VersionDetail>;

  /**
   * Version groups categorize highly similar versions of the games.
   */
  versionGroupList: (input: {
    /** Number of results to return per page. */
    limit?: number;
    /** The initial index from which to return the results. */
    offset?: number;
    /** > Only available locally and not at [pokeapi.co](https://pokeapi.co/v2/) Case-insensitive query applied on the `name` property.  */
    q?: string;
  }) => Promise<PaginatedVersionGroupSummaryList>;

  /**
   * Version groups categorize highly similar versions of the games.
   */
  versionGroupRetrieve: (input: {
    /** This parameter can be a string or an integer. */
    id: string;
  }) => Promise<VersionGroupDetail>;

  /**
   * Handles Pokemon Encounters as a sub-resource.
   */
  pokemonEncountersList: (input: {
    /** A unique integer value identifying the Pokémon. */
    pokemon_id: number;
  }) => Promise<(PokemonEncounterResponse)[]>;
};

export * from "./schemas.js";
