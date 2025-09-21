


export default async function ProductPage({params}) {
    const { productid } = params;
    console.log('productid:', productid);

    const res = await fetch(`https://fakestoreapi.com/products/${productid}`);
    const data = await res.json();
    console.log('data:', data);

    return (
        <div>
            <h1>Product Page {productid}</h1>
            <p>{data.title}</p>
        </div>
    );
}

