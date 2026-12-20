import { Navigate, useParams } from "react-router-dom";
import LegalPageLayout from "@/pages/common/LegalPageLayout";
import { PRODUCT_POLICIES } from "./products";
import { POLICY_TITLES, PRODUCT_POLICY_META, isPolicyProduct, type PolicyKind } from "./products/meta";

/** /privacy/:product, /cookies/:product and /terms/:product. Unknown products get the general policy. */
const ProductPolicy = ({ kind }: { kind: PolicyKind }) => {
  const { product } = useParams();
  if (!isPolicyProduct(product)) return <Navigate to={`/${kind}`} replace />;

  const { name, lastUpdated } = PRODUCT_POLICY_META[product];
  return (
    <LegalPageLayout
      key={`${kind}/${product}`}
      title={`${name} ${POLICY_TITLES[kind]}`}
      lastUpdated={lastUpdated}
      sections={PRODUCT_POLICIES[product][kind]}
    />
  );
};

export default ProductPolicy;
