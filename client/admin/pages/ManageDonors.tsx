import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ManageDonors = () => {
  const [donors, setDonors] = useState([]);

  const fetchDonors = async () => {
    const querySnapshot = await getDocs(collection(db, "donors"));
    const donorList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setDonors(donorList);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to remove this donor?")) {
      await deleteDoc(doc(db, "donors", id));
      toast.success("Donor removed successfully");
      fetchDonors();
    }
  };

  useEffect(() => { fetchDonors(); }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Blood Donors</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Blood Group</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {donors.map((donor: any) => (
            <TableRow key={donor.id}>
              <TableCell>{donor.name}</TableCell>
              <TableCell className="font-bold text-red-600">{donor.bloodGroup}</TableCell>
              <TableCell>{donor.city}</TableCell>
              <TableCell>
                <Button variant="destructive" onClick={() => handleDelete(donor.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ManageDonors;