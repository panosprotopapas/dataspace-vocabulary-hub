# Supported constructs and test cases

This describes the test cases and features supported by JSON Schema Import functionality of the FIT Wizard.

Version draft-07 features are supported.

## Table

## Structure test cases

| schema link | name | description | status |
| - | - | - | - |
| 0 | Basic single | Only single data type properties on first level| v |
| 1 | Basic array | Single level now also with arrays | v |
| 2 | Objects with objects | Obj with obj in them with only single simple types | v |
| 3 | Arrays minItems | Array objs and simples | v |
| 4 | Ref Local | Use Definitions and $ref | X does not work. new issue about $refs in jsonpointer |
| 5 | AllOf | Allof To include more properties from set of schemas| v |
| 6 | OneOf simple & nested | Prop whose value can be one of uri or string w. pattern | v/X : Single oneOf is working fine. Nested, not yet |
| 7 |  |  |  |
| 8 |  |  |  |

## Misc test cases

| schema link | features | description |
| - | - | - |
| A | Description from levels | Get descriptions if necessary from higher-level entities (in xOf trees)
| B | URI choices |  |
| C | Typeless objects  | Obj with props no obj type mentioned. |
| D | Value constraints |  |
| E | Anonymous objects with duplicate names |  | |  |



## Not supported yet

| feature | description | implementation approach |
| - | - | - |
| allOf | Adds possible props to root | Add all in case of object |
| anyOf | Adds possible props to root | Add all in case of object with props, add one of them in case of target of prop. |
| oneOf | Usually used to get One Target for a Prop? | Resolve first object or simple type and offer only that one. |

## Other findings

 - When is type object necessary to mention? It can have just properties, makes it an object right?

 - No obvious choice for URIs for anonymous properties. Prop names may be duplicated in message. oneOf and root obj has no name always. Of course people can use definitions, as ref. Maybe in case of defs always use that as URI.

 - URIs of sub schemas should ideally go via $id. 
