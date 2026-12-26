export const welcomeTemplate = (name) => {

return `

<h2>Welcome ${name}</h2>

<p>

Thank you for joining the

<b>Food Donation and Distribution System</b>.

</p>

<p>

Together we can reduce food waste and help people in need.

</p>

`;

};

export const donationAssignedTemplate = (food) => {

return `

<h2>Donation Assigned</h2>

<p>

Your donation

<b>${food}</b>

has been assigned to a volunteer.

</p>

`;

};

export const requestAcceptedTemplate = () => {

return `

<h2>Food Request Accepted</h2>

<p>

Your food request has been accepted.

A volunteer will contact you soon.

</p>

`;

};

export const deliveryCompletedTemplate = () => {

return `

<h2>Delivery Completed</h2>

<p>

The food delivery has been completed.

Thank you for using our system.

</p>

`;

};