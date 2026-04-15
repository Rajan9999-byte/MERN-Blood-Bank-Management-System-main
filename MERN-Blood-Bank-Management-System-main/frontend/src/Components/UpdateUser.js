import { useState, useEffect } from 'react';

const UpdateUser = () => {
    const [donors, setDonors] = useState([]);
    const [searchItem, setSearchItem] = useState('');
    const [selectedDonor, setSelectedDonor] = useState(null);
    const [name, setName] = useState('');
    const [CNIC, setCNIC] = useState('');
    const [phone, setPhoneNumber] = useState('');
    const [city, setCity] = useState('');
    const [bloodGroup, setBloodGroup] = useState('');

    useEffect(() => {
        fetchDonors();
    }, []);

    const fetchDonors = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:4000/admin/retrieveAllDonors', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                }
            });

            if (response.status === 200) {
                const data = await response.json();
                setDonors(data.donors);
            } else if (response.status === 403) {
                alert("You are not authorized to perform this action");
                window.location.href = '/login';
            } else {
                alert("Error occurred while retrieving donors");
            }

        } catch (error) {
            console.log("Error occurred while retrieving donors", error);
        }
    };

    const handleSearch = donors.filter((donor) =>
        donor.name.toLowerCase().includes(searchItem.toLowerCase())
    );

    const handleBack = () => {
        window.location.href = '/admin/dashboard';
    };

    const updateUserEnable = (donor) => {
        setSelectedDonor(donor);
        setName(donor.name);
        setCNIC(donor.CNIC);
        setPhoneNumber(donor.phoneNumber);
        setCity(donor.city);
        setBloodGroup(donor.bloodGroup);
    };

    const handleUpdate = async (event) => {
        event.preventDefault();
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('http://localhost:4000/admin/updateDonor', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify({
                    name,
                    CNIC,
                    phoneNumber: phone,
                    email: selectedDonor.email,
                    city,
                    bloodGroup
                })
            });

            if (response.status === 200) {
                alert("Donor updated successfully!");
                window.location.href = '/admin/dashboard';
            } else {
                alert("Error occurred while updating donor");
            }
        } catch (error) {
            console.log("Error occurred while updating donor", error);
        }

        setSelectedDonor(null);
    };

    const deleteUser = async (email) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('http://localhost:4000/admin/deleteDonor', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify({ email })
            });

            if (response.status === 200) {
                alert("Donor deleted successfully!");
                window.location.href = '/admin/dashboard';
            } else {
                alert("Error occurred while deleting donor");
            }
        } catch (error) {
            console.log("Error occurred while deleting donor", error);
        }
    };

    return (
        <div>
            <h1>Update User</h1>

            <div className="searchbox">
                <input
                    type="text"
                    placeholder="Search Donor by Name"
                    value={searchItem}
                    onChange={(event) => setSearchItem(event.target.value)}
                />
            </div>

            <div className="tbl-header">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>CNIC</th>
                            <th>Phone Number</th>
                            <th>Email</th>
                            <th>City</th>
                            <th>Blood Group</th>
                            <th>Update</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                </table>
            </div>

            <div className="tbl-content">
                <table>
                    <tbody>
                        {handleSearch.map((donor) => (
                            <tr key={donor.email}>
                                <td>{donor.name}</td>
                                <td>{donor.CNIC}</td>
                                <td>{donor.phoneNumber}</td>
                                <td>{donor.email}</td>
                                <td>{donor.city}</td>
                                <td>{donor.bloodGroup}</td>
                                <td><button onClick={() => updateUserEnable(donor)}>Update</button></td>
                                <td><button onClick={() => deleteUser(donor.email)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedDonor && (
                <div className="login-box">
                    <h2>Update Donor</h2>
                    <form onSubmit={handleUpdate}>
                        <div className="user-box">
                            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>

                        <div className="user-box">
                            <input type="text" placeholder="CNIC" pattern="\d{5}-\d{7}-\d" value={CNIC} onChange={(e) => setCNIC(e.target.value)} required />
                        </div>

                        <div className="user-box">
                            <input type="text" placeholder="Phone Number (11-Digit)" pattern="^\d{11}$" value={phone} onChange={(e) => setPhoneNumber(e.target.value)} required />
                        </div>

                        <div className="user-box">
                            <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
                        </div>

                        <div className="user-box">
                            <input type="text" placeholder="Blood Group" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required />
                        </div>

                        <button type="submit">Update</button>
                    </form>
                </div>
            )}

            <button onClick={handleBack}>Back</button>
        </div>
    );
};

export default UpdateUser;
