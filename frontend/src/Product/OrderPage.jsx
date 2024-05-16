function OrderPage() {
  const [order, setOrder] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetchOrder(id).then((order) => {
      setOrder(order);
    });
  }, [id]);

  if (!order) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Order Details</h1>
      <p>Order ID: {order.id}</p>
      <p>Product: {order.product.name}</p>
      <p>Price: {order.product.price}</p>
      <p>Quantity: {order.quantity}</p>
    </div>
  );
}
