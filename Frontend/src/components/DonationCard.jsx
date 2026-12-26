function DonationCard({ donation }) {

    return (

        <div className="card shadow-sm mb-3">

            <div className="card-body">
                <img

                    src={donation.foodImage}

                    alt={donation.foodName}

                    className="card-img-top"

                    height="200"

                    />

                <h5>{donation.foodName}</h5>

                <p>
                    <strong>Quantity :</strong> {donation.quantity}
                </p>

                <p>
                    <strong>Category :</strong> {donation.category}
                </p>

                <p>
                    <strong>Location :</strong> {donation.pickupLocation}
                </p>

                <p>
                    <strong>Expiry :</strong> {donation.expiryDate}
                </p>

                <span className="badge bg-success">
                    {donation.status}
                </span>

            </div>

        </div>

    );
}

export default DonationCard;