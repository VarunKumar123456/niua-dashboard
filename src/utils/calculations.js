export const calculateKPIs = (data) => {
  const total = data.length;

  const approved = data.filter(d => d.status === "Approved").length;

  const rejected = data.filter(d => d.status === "Rejected").length;

  const totalCollection = data.reduce(
    (sum, d) => sum + d.collection_inr,
    0
  );

  return { total, approved, rejected, totalCollection };
};

export const getCityData = (data) => {
  const result = {};

  data.forEach(item => {
    if (!result[item.tenant]) {
      result[item.tenant] = { city: item.tenant, total: 0 };
    }
    result[item.tenant].total += item.collection_inr;
  });

  return Object.values(result);
};