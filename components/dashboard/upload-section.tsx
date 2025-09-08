"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle, AlertCircle, Clock } from "lucide-react"

interface UploadRecord {
  id: string
  fileName: string
  type: "attendance" | "fees" | "assignments"
  uploadDate: string
  status: "processing" | "completed" | "failed"
  recordsProcessed?: number
  errors?: string[]
}

export function UploadSection() {
  const [uploads, setUploads] = useState<UploadRecord[]>([
    {
      id: "1",
      fileName: "attendance_jan_2024.csv",
      type: "attendance",
      uploadDate: "2024-01-23T10:30:00Z",
      status: "completed",
      recordsProcessed: 150,
    },
    {
      id: "2",
      fileName: "fees_semester_1.csv",
      type: "fees",
      uploadDate: "2024-01-22T14:15:00Z",
      status: "completed",
      recordsProcessed: 148,
    },
    {
      id: "3",
      fileName: "assignments_cs_dept.csv",
      type: "assignments",
      uploadDate: "2024-01-21T09:45:00Z",
      status: "failed",
      errors: ["Invalid student ID in row 23", "Missing score in row 45"],
    },
  ])

  const handleFileUpload = (type: "attendance" | "fees" | "assignments") => {
    // Mock file upload
    const newUpload: UploadRecord = {
      id: Date.now().toString(),
      fileName: `${type}_${new Date().toISOString().split("T")[0]}.csv`,
      type,
      uploadDate: new Date().toISOString(),
      status: "processing",
    }

    setUploads([newUpload, ...uploads])

    // Simulate processing
    setTimeout(() => {
      setUploads((prev) =>
        prev.map((upload) =>
          upload.id === newUpload.id
            ? { ...upload, status: "completed", recordsProcessed: Math.floor(Math.random() * 100) + 50 }
            : upload,
        ),
      )
    }, 3000)
  }

  const getStatusIcon = (status: UploadRecord["status"]) => {
    switch (status) {
      case "processing":
        return <Clock className="h-4 w-4 text-status-yellow" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-status-green" />
      case "failed":
        return <AlertCircle className="h-4 w-4 text-status-red" />
    }
  }

  const getStatusColor = (status: UploadRecord["status"]) => {
    switch (status) {
      case "processing":
        return "bg-status-yellow/10 text-status-yellow border-status-yellow/20"
      case "completed":
        return "bg-status-green/10 text-status-green border-status-green/20"
      case "failed":
        return "bg-status-red/10 text-status-red border-status-red/20"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Upload className="h-5 w-5 text-primary" />
          <span>Data Upload & ETL</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Upload Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Button
            onClick={() => handleFileUpload("attendance")}
            className="flex items-center space-x-2 rounded-xl h-12"
            variant="outline"
          >
            <FileText className="h-4 w-4" />
            <span>Upload Attendance</span>
          </Button>
          <Button
            onClick={() => handleFileUpload("fees")}
            className="flex items-center space-x-2 rounded-xl h-12"
            variant="outline"
          >
            <FileText className="h-4 w-4" />
            <span>Upload Fees</span>
          </Button>
          <Button
            onClick={() => handleFileUpload("assignments")}
            className="flex items-center space-x-2 rounded-xl h-12"
            variant="outline"
          >
            <FileText className="h-4 w-4" />
            <span>Upload Assignments</span>
          </Button>
        </div>

        {/* Upload History */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Recent Uploads</h4>
          {uploads.map((upload) => (
            <div key={upload.id} className="p-4 rounded-xl border bg-card">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(upload.status)}
                  <div>
                    <h5 className="font-medium text-foreground">{upload.fileName}</h5>
                    <p className="text-sm text-muted-foreground capitalize">{upload.type} data</p>
                  </div>
                </div>
                <Badge className={getStatusColor(upload.status)} variant="outline">
                  {upload.status.toUpperCase()}
                </Badge>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uploaded: {formatDate(upload.uploadDate)}</span>
                {upload.recordsProcessed && (
                  <span className="text-status-green">{upload.recordsProcessed} records processed</span>
                )}
              </div>

              {upload.errors && upload.errors.length > 0 && (
                <div className="mt-2 p-2 bg-status-red/10 rounded-lg border border-status-red/20">
                  <p className="text-sm font-medium text-status-red mb-1">Errors:</p>
                  <ul className="text-xs text-status-red space-y-1">
                    {upload.errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
