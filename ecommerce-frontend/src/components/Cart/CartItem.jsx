export default function CartItem({ item, onRemove }) {

    return (

        <tr>

            <td style={{ width: "120px" }}>

                <img
                    src={item.product.imageUrl}
                    alt={item.product.productName}
                    style={{
                        width: "90px",
                        height: "90px",
                        objectFit: "contain",
                        borderRadius: "10px",
                        border: "1px solid #ddd",
                        padding: "5px",
                        backgroundColor: "#fff"
                    }}
                />

            </td>

            <td className="fw-semibold">

                {item.product.productName}

            </td>

            <td>

                ₹ {item.product.price}

            </td>

            <td>

                {item.quantity}

            </td>

            <td className="fw-bold text-success">

                ₹ {item.product.price * item.quantity}

            </td>

            <td>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onRemove(item.cartItemId)}
                >
                    Remove
                </button>

            </td>

        </tr>

    );

}