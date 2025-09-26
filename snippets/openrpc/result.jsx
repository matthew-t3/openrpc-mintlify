export const Result = ({ result }) => {
  return (
    <>
      <Heading level={3} noAnchor>
        Response
      </Heading>
      {result.description && <p>{result.description}</p>}
      {result.schema.properties &&
        Object.entries(result.schema.properties).map(([key, value]) => (
          <ResponseField
            name={key}
            type={value.type}
            required={(result.schema.required || []).includes(key)}
          >
            {value.description}
          </ResponseField>
        ))}
    </>
  );
};
