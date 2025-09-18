"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Calculator,
  Scale,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Heart,
  Baby,
  UserCheck,
  Check,
  ChevronsUpDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { REGIONS, calculateGarnishment, type CalculationResult } from "@/lib/garnishment-data"

export default function GarnishmentCalculator() {
  const [monthlySalary, setMonthlySalary] = useState<string>("")
  const [selectedRegion, setSelectedRegion] = useState<string>("")
  const [regionOpen, setRegionOpen] = useState(false)
  const [childrenCount, setChildrenCount] = useState<string>("0")
  const [childrenOpen, setChildrenOpen] = useState(false)
  const [parentsCount, setParentsCount] = useState<string>("0")
  const [maritalStatus, setMaritalStatus] = useState<string>("single")
  const [result, setResult] = useState<CalculationResult | null>(null)

  const handleCalculate = () => {
    const salary = Number.parseFloat(monthlySalary)
    const regionIndex = REGIONS.findIndex((region) => region.name === selectedRegion)
    const children = Number.parseInt(childrenCount)
    const parents = Number.parseInt(parentsCount)
    const married = maritalStatus === "married"

    if (isNaN(salary) || salary <= 0 || regionIndex === -1 || isNaN(children) || isNaN(parents)) {
      return
    }

    const calculationResult = calculateGarnishment(salary, regionIndex, children, parents, married)
    setResult(calculationResult)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("zh-TW", {
      style: "currency",
      currency: "TWD",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Scale className="h-8 w-8 text-secondary" />
            <h1 className="text-3xl font-bold text-balance">強制執行薪資扣押計算器</h1>
          </div>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
            根據中華民國114年度各地區最低生活費標準，計算薪資是否可能被強制執行扣押及扣押金額
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                計算參數
              </CardTitle>
              <CardDescription>請輸入您的薪資資訊和扶養狀況</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="salary" className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  月薪（新台幣）
                </Label>
                <Input
                  id="salary"
                  type="number"
                  placeholder="請輸入月薪金額"
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(e.target.value)}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="region">居住地區</Label>
                <Popover open={regionOpen} onOpenChange={setRegionOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={regionOpen}
                      className="w-full justify-between bg-transparent"
                    >
                      {selectedRegion || "請選擇或搜尋居住地區..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="搜尋地區名稱..." />
                      <CommandList>
                        <CommandEmpty>找不到相符的地區。</CommandEmpty>
                        <CommandGroup>
                          {REGIONS.map((region) => (
                            <CommandItem
                              key={region.name}
                              value={region.name}
                              onSelect={(currentValue) => {
                                setSelectedRegion(currentValue === selectedRegion ? "" : currentValue)
                                setRegionOpen(false)
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedRegion === region.name ? "opacity-100" : "opacity-0",
                                )}
                              />
                              {region.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="marriage" className="flex items-center gap-2">
                  <Heart className="h-4 w-4" />
                  婚姻狀態
                </Label>
                <Select value={maritalStatus} onValueChange={setMaritalStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">未婚</SelectItem>
                    <SelectItem value="married">已婚</SelectItem>
                    <SelectItem value="divorced">離婚</SelectItem>
                    <SelectItem value="widowed">喪偶</SelectItem>
                    <SelectItem value="separated">分居</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="children" className="flex items-center gap-2">
                  <Baby className="h-4 w-4" />
                  扶養子女人數
                </Label>
                <Popover open={childrenOpen} onOpenChange={setChildrenOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={childrenOpen}
                      className="w-full justify-between bg-transparent"
                    >
                      {childrenCount === "0" ? "無扶養子女" : `${childrenCount}人`}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="搜尋人數..." />
                      <CommandList>
                        <CommandEmpty>請輸入0-15之間的數字。</CommandEmpty>
                        <CommandGroup>
                          {Array.from({ length: 16 }, (_, i) => i).map((count) => (
                            <CommandItem
                              key={count}
                              value={count.toString()}
                              onSelect={(currentValue) => {
                                setChildrenCount(currentValue)
                                setChildrenOpen(false)
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  childrenCount === count.toString() ? "opacity-100" : "opacity-0",
                                )}
                              />
                              {count === 0 ? "無扶養子女" : `${count}人`}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="parents" className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  扶養父母人數
                </Label>
                <Select value={parentsCount} onValueChange={setParentsCount}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[0, 1, 2].map((count) => (
                      <SelectItem key={count} value={count.toString()}>
                        {count === 0 ? "無扶養父母" : `${count}人`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleCalculate}
                className="w-full"
                size="lg"
                disabled={!monthlySalary || !selectedRegion}
              >
                開始計算
              </Button>
            </CardContent>
          </Card>

          {/* Result Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5" />
                計算結果
              </CardTitle>
              <CardDescription>強制執行扣押可能性與金額試算</CardDescription>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-4">
                  {/* Main Result */}
                  <div className="text-center p-4 rounded-lg bg-muted">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {result.canBeGarnished ? (
                        <AlertTriangle className="h-6 w-6 text-destructive" />
                      ) : (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      )}
                      <span className="text-lg font-semibold">
                        {result.canBeGarnished ? "可能被扣薪" : "不會被扣薪"}
                      </span>
                    </div>
                    {result.canBeGarnished && (
                      <div className="text-2xl font-bold text-destructive">
                        {formatCurrency(result.actualGarnishment)}
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Detailed Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">計算明細</h4>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>基準額：</div>
                      <div className="font-mono">{formatCurrency(result.basicAmount)}</div>

                      <div>本人必要生活費：</div>
                      <div className="font-mono">{formatCurrency(result.personalLivingCost)}</div>

                      {result.dependencyDetails.length > 0 && (
                        <>
                          <div className="col-span-2 mt-2 mb-1">
                            <div className="text-sm font-medium text-muted-foreground">扶養者明細：</div>
                          </div>
                          {result.dependencyDetails.map((detail, index) => (
                            <div key={index} className="col-span-2 ml-4 grid grid-cols-2 gap-2 text-xs">
                              <div>
                                {detail.type === "children" ? "扶養子女" : "扶養父母"}({detail.count}人 × {detail.ratio}
                                倍)：
                              </div>
                              <div className="font-mono">{formatCurrency(detail.totalCost)}</div>
                            </div>
                          ))}
                        </>
                      )}

                      <div className="font-semibold">必要生活費總額：</div>
                      <div className="font-mono font-semibold">{formatCurrency(result.totalLivingCost)}</div>

                      <Separator className="col-span-2" />

                      <div>候選扣押額：</div>
                      <div className="font-mono">{formatCurrency(result.candidateGarnishment)}</div>

                      <div>法定上限（1/3薪資）：</div>
                      <div className="font-mono">{formatCurrency(result.legalLimit)}</div>

                      <div className="font-semibold text-destructive">實際可扣押額：</div>
                      <div className="font-mono font-semibold text-destructive">
                        {formatCurrency(result.actualGarnishment)}
                      </div>
                    </div>
                  </div>

                  {/* Legal Notice */}
                  <div className="p-3 bg-muted rounded-lg text-xs text-muted-foreground">
                    <p className="font-semibold mb-1">法律聲明：</p>
                    <p>本計算器僅供參考，實際強制執行結果可能因個案情況而異。 如需專業法律建議，請諮詢合格律師。</p>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>請填寫左側資訊後點擊計算</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>計算說明與法律依據</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-2">計算公式</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• 基準額 = 該地每人每月最低生活費 × 1.2</li>
                  <li>• 本人必要生活費 = 基準額</li>
                  <li>• 扶養子女 = 基準額 × 1.0 × 人數（已婚者與配偶平分為0.5倍）</li>
                  <li>• 扶養父母 = 基準額 × 1.0 × 人數</li>
                  <li>• 實際可扣押額 = min(候選扣押額, 月薪×1/3)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">扶養負擔說明</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• 扶養子女：未婚者承擔全額，已婚者與配偶平分</li>
                  <li>• 扶養父母：承擔全額（1.0倍基準額）</li>
                  <li>• 適用於中華民國114年度標準</li>
                  <li>• 扶養父母人數限制最多2人（防呆機制）</li>
                  <li>• 支援搜尋功能的地區及人數選擇</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <h4 className="font-semibold mb-3 text-amber-800">重要法律說明</h4>
              <div className="space-y-3 text-sm text-amber-700">
                <div>
                  <p className="font-medium">扶養比例計算標準：</p>
                  <p>
                    債務人及其共同生活親屬的生活所必需費用，以「最近一年衛生福利部或直轄市政府公告當地每人每月最低生活費的1.2倍」作為計算基準。
                  </p>
                </div>

                <div>
                  <p className="font-medium">扶養責任分擔：</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>扶養比例並非固定，需視個案情況而定</li>
                    <li>兄弟姊妹不一定平分扶養責任</li>
                    <li>法院會依據《民法》規定，視債務人的扶養能力與責任決定</li>
                  </ul>
                </div>

                <div>
                  <p className="font-medium">證明文件要求：</p>
                  <p>
                    債務人需向法院提出受扶養人姓名、應負擔之扶養比例，並提供全戶戶籍謄本、受扶養人的財產所得資料等，以證明扶養關係。
                  </p>
                </div>

                <div>
                  <p className="font-medium">救濟途徑：</p>
                  <p>
                    如果債務人認為扣押金額影響其維持扶養親屬的基本生活，可向法院提出聲明異議，以重新評估並調整扣押金額。
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
