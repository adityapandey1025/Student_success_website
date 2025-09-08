"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { mockAuth } from "@/lib/auth"
import { mockStudents, mockCompanies } from "@/lib/mock-data"
import { Award, TrendingUp, Target, Star, Building2, Users, Briefcase } from "lucide-react"
import { DropoutRiskCard } from "@/components/dashboard/dropout-risk-card"

export default function PlacementPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await mockAuth.getCurrentUser()
        if (!currentUser) {
          router.push("/")
          return
        }
        setUser(currentUser)
      } catch (error) {
        console.error("Auth check failed:", error)
        router.push("/")
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleLogout = async () => {
    try {
      await mockAuth.logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
      router.push("/")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const student = mockStudents[0]
  const companies = mockCompanies

  const getFitBadge = (fit: number) => {
    if (fit >= 80) return <Badge className="bg-green-100 text-green-800">Excellent Fit</Badge>
    if (fit >= 60) return <Badge className="bg-yellow-100 text-yellow-800">Good Fit</Badge>
    return <Badge className="bg-red-100 text-red-800">Needs Improvement</Badge>
  }

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "Very Hard":
        return <Badge className="bg-red-100 text-red-800">Very Hard</Badge>
      case "Hard":
        return <Badge className="bg-orange-100 text-orange-800">Hard</Badge>
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "Easy":
        return <Badge className="bg-green-100 text-green-800">Easy</Badge>
      default:
        return <Badge variant="outline">{difficulty}</Badge>
    }
  }

  const calculateCompanyFit = (company: any, student: any) => {
    let fit = 0
    let reasons = []

    // CGPA check
    if (student.cgpa >= company.minCGPA) {
      fit += 30
    } else {
      reasons.push(`CGPA ${student.cgpa} below required ${company.minCGPA}`)
    }

    // Backlogs check
    if (student.backlogs <= company.maxBacklogs) {
      fit += 20
    } else {
      reasons.push(`Too many backlogs (${student.backlogs} > ${company.maxBacklogs})`)
    }

    // Skills match
    const matchingSkills = company.requiredSkills.filter((skill: string) => 
      student.skills.includes(skill)
    )
    const skillMatchPercentage = (matchingSkills.length / company.requiredSkills.length) * 50
    fit += skillMatchPercentage

    if (matchingSkills.length === 0) {
      reasons.push("No matching skills")
    } else if (matchingSkills.length < company.requiredSkills.length) {
      reasons.push(`Only ${matchingSkills.length}/${company.requiredSkills.length} skills match`)
    }

    return { fit: Math.round(fit), reasons }
  }

  const getSkillLevel = (level: number) => {
    if (level >= 80) return "Expert"
    if (level >= 60) return "Advanced"
    if (level >= 40) return "Intermediate"
    return "Beginner"
  }

  const getSkillColor = (level: number) => {
    if (level >= 80) return "bg-green-500"
    if (level >= 60) return "bg-yellow-500"
    if (level >= 40) return "bg-blue-500"
    return "bg-red-500"
  }

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Placement Fit</h1>
            <p className="text-muted-foreground">Analyze your placement readiness and company fit</p>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Readiness Score: {student.placementReadiness}%</span>
          </div>
        </div>

        {/* Placement Readiness Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{student.placementReadiness}%</div>
                  <div className="text-sm text-muted-foreground">Overall Readiness</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-xl">
                  <Target className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{student.cgpa}</div>
                  <div className="text-sm text-muted-foreground">CGPA</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-xl">
                  <Star className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">3</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-xl">
                  <Briefcase className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">5</div>
                  <div className="text-sm text-muted-foreground">Skills</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dropout Risk (ML Prediction) */}
        <DropoutRiskCard student={student} />

        {/* Skills Assessment */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-primary" />
              <span>Skills Assessment</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { skill: "Programming", level: 85 },
                { skill: "Problem Solving", level: 78 },
                { skill: "Communication", level: 72 },
                { skill: "Teamwork", level: 88 },
                { skill: "Leadership", level: 65 },
              ].map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{skill.skill}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      <Badge variant="outline" className="text-xs">
                        {getSkillLevel(skill.level)}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Company Fit Analysis */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-primary" />
              <span>Company Fit Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {companies.map((company, index) => {
                const { fit, reasons } = calculateCompanyFit(company, student)
                return (
                  <div key={index} className="p-4 rounded-xl border bg-card">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{company.name}</h3>
                          <p className="text-sm text-muted-foreground">{company.description}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs text-muted-foreground">Package: {company.package}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">Min CGPA: {company.minCGPA}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-foreground mb-1">{fit}%</div>
                        {getFitBadge(fit)}
                        <div className="mt-2">
                          <Progress value={fit} className="w-24" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Difficulty:</span>
                        {getDifficultyBadge(company.difficulty)}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Skills:</span>
                        <div className="flex space-x-1">
                          {company.requiredSkills.slice(0, 3).map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {company.requiredSkills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{company.requiredSkills.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {reasons.length > 0 && (
                      <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
                        <p className="text-xs text-yellow-800">
                          <strong>Areas to improve:</strong> {reasons.join(", ")}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Placement Tips */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Placement Preparation Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Technical Skills:</strong> Focus on improving your programming skills and problem-solving abilities. Practice coding challenges regularly.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-green-50 border border-green-200">
                <p className="text-sm text-green-800">
                  <strong>Soft Skills:</strong> Enhance your communication and teamwork skills. These are crucial for most job roles.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-yellow-50 border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  <strong>Projects:</strong> Work on meaningful projects that showcase your skills and interests. Document them well for your portfolio.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200">
                <p className="text-sm text-purple-800">
                  <strong>Networking:</strong> Attend career fairs, connect with alumni, and build professional relationships in your field of interest.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
