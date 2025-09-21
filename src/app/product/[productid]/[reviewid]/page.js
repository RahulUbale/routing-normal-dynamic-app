export default async function ReviewId({params}) {
    const {productid, reviewid} = await params;
    return(<h1>Review {reviewid} for product {productid}</h1>)
}