import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const ManageRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const snapshot = await getDocs(collection(db, "bloodRequests"));
    setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const updateStatus = async (id: string, newStatus: string) => {
    await updateDoc(doc(db, "bloodRequests", id), { status: newStatus });
    toast.success(`Request ${newStatus}`);
    fetchRequests();
  };

  useEffect(() => { fetchRequests(); }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Patient Blood Requests</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient</TableHead>
            <TableHead>Blood Type</TableHead>
            <TableHead>Urgency</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((req: any) => (
            <TableRow key={req.id}>
              <TableCell>{req.patientName}</TableCell>
              <TableCell className="font-bold">{req.bloodType}</TableCell>
              <TableCell>
                <Badge variant={req.urgency === "Critical" ? "destructive" : "outline"}>
                  {req.urgency}
                </Badge>
              </TableCell>
              <TableCell>{req.status}</TableCell>
              <TableCell className="space-x-2">
                <Button size="sm" onClick={() => updateStatus(req.id, "Approved")}>Approve</Button>
                <Button size="sm" variant="outline" onClick={() => updateStatus(req.id, "Fulfilled")}>Done</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ManageRequests;