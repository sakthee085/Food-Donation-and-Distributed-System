function RequestCard({ request }) {

    return (

        <div className="card shadow-sm mb-3">

            <div className="card-body">

                <h5>{request.foodType}</h5>

                {

                    request.donationId &&

                    <p className="text-muted mb-2">
                        <small>Claimed from donation: {request.donationId.foodName}</small>
                    </p>

                }

                <p>
                    <strong>Quantity :</strong> {request.quantity}
                </p>

                <p>
                    <strong>Address :</strong> {request.address}
                </p>

                <p>
                    <strong>Status :</strong>
                </p>

                <span className="badge bg-primary">
                    {request.status}
                </span>

            </div>

        </div>

    );
}

export default RequestCard;