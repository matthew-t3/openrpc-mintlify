export const Params = ({ params }) => {
  function getParamType(type, schema) {
    switch (type) {
      case "string":
        return "string";
      case "integer":
        return "number";
      case "boolean":
        return "boolean";
      case "array": {
        // TODO: Handle edge cases
        const paramType = getParamType(schema.items.type);
        return `${paramType}[]`;
      }
      default:
        return type;
    }
  }
  
  return (
    <>
      <Heading level={3} noAnchor>
        Path params
      </Heading>
      {params.map((param) => (
        <ParamField
          path={param.name}
          key={param.name}
          required={param.required}
          type={getParamType(param.schema.type, param.schema)}
        >
          {param.description}
        </ParamField>
      ))}
    </>
  );
};
