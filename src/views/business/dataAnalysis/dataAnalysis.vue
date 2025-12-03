<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_16" ref="flex_16" class="flex_16">
        <text-component
          id="text_42"
          ref="text_42"
          class="text_42"
          text="数据分析决策"
        />
        <text-component
          id="text_43"
          ref="text_43"
          class="text_43"
          text="提供宅基地规模、布局、利用状况等多维度分析，支持闲置宅基地盘活利用评估与规划决策"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <flex-component id="flex_2" ref="flex_2" class="flex_2">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="宅基地总宗数"
            />
          </flex-component>
          <text-component
            id="text_3"
            ref="text_3"
            class="text_3"
            text="12,580"
          />
          <text-component id="text_4" ref="text_4" class="text_4" text="宗" />
        </normal-component>
        <normal-component id="normal_4" ref="normal_4" class="normal_4">
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="总面积"
            />
          </flex-component>
          <text-component
            id="text_6"
            ref="text_6"
            class="text_6"
            text="8,456"
          />
          <text-component id="text_7" ref="text_7" class="text_7" text="亩" />
        </normal-component>
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="闲置率"
            />
          </flex-component>
          <text-component id="text_9" ref="text_9" class="text_9" text="18.5" />
          <text-component id="text_10" ref="text_10" class="text_10" text="%" />
        </normal-component>
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="8293837839532070.png"
            />
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="违规率"
            />
          </flex-component>
          <text-component
            id="text_12"
            ref="text_12"
            class="text_12"
            text="3.2"
          />
          <text-component id="text_13" ref="text_13" class="text_13" text="%" />
        </normal-component>
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_5"
              ref="image_5"
              class="image_5"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="审批通过率"
            />
          </flex-component>
          <text-component
            id="text_15"
            ref="text_15"
            class="text_15"
            text="92.6"
          />
          <text-component id="text_16" ref="text_16" class="text_16" text="%" />
        </normal-component>
      </flex-component>
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="数据分析"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_8" ref="normal_8" class="normal_8">
          <!-- 选项卡 -->
          <el-tabs
            id="tabs_1"
            class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
            :style="{ '--tabsItemColor': '#303133' }"
            v-model="tabs1ActiveName"
            tab-position="top"
            type=""
          >
            <el-tab-pane name="Ojkbdp" label="综合统计">
              <template v-if="tabs1ActiveName === 'Ojkbdp'">
                <normal-component id="normal_9" ref="normal_9" class="normal_9">
                  <div id="search_1" class="search_1 search-render-box">
                    <div class="search-item search-item-default">
                      <span class="search-label" style="width: 75px">
                        时间范围
                      </span>
                      <date-range-picker-component
                        ref="date_range_picker_1"
                        id="date_range_picker_1"
                        class="date_range_picker_1"
                        style="width: 250px"
                        startPlaceholder="开始时间"
                        endPlaceholder="结束时间"
                        :editable="true"
                        v-model:value="modelOption.date_range_picker_1"
                      />
                    </div>
                    <div class="search-item search-item-default">
                      <span class="search-label" style="width: 75px">
                        行政区域
                      </span>
                      <select-component
                        ref="select_1"
                        id="select_1"
                        class="select_1"
                        style="width: 250px"
                        placeholder="请选择区域"
                        :compReadonly="false"
                        v-model="modelOption.select_1"
                        :optionItem="select1OptionItemsList"
                      />
                    </div>
                    <div class="search-button-box default">
                      <button-component
                        compSize="default"
                        type="primary"
                        icon="Search"
                        buttonText="查询"
                      />
                      <button-component
                        :plain="true"
                        compSize="default"
                        type="default"
                        icon="Refresh"
                        buttonText="重置"
                      />
                    </div>
                  </div>
                  <flex-component id="flex_7" ref="flex_7" class="flex_7">
                    <normal-component
                      id="normal_10"
                      ref="normal_10"
                      class="normal_10"
                    >
                      <text-component
                        id="text_17"
                        ref="text_17"
                        class="text_17"
                        text="总宗数"
                      />
                      <text-component
                        id="text_18"
                        ref="text_18"
                        class="text_18"
                        text="12,580宗"
                      />
                    </normal-component>
                    <normal-component
                      id="normal_11"
                      ref="normal_11"
                      class="normal_11"
                    >
                      <text-component
                        id="text_19"
                        ref="text_19"
                        class="text_19"
                        text="总面积"
                      />
                      <text-component
                        id="text_20"
                        ref="text_20"
                        class="text_20"
                        text="8,456亩"
                      />
                    </normal-component>
                    <normal-component
                      id="normal_12"
                      ref="normal_12"
                      class="normal_12"
                    >
                      <text-component
                        id="text_21"
                        ref="text_21"
                        class="text_21"
                        text="户均面积"
                      />
                      <text-component
                        id="text_22"
                        ref="text_22"
                        class="text_22"
                        text="186平方米"
                      />
                    </normal-component>
                    <normal-component
                      id="normal_13"
                      ref="normal_13"
                      class="normal_13"
                    >
                      <text-component
                        id="text_23"
                        ref="text_23"
                        class="text_23"
                        text="建筑密度"
                      />
                      <text-component
                        id="text_24"
                        ref="text_24"
                        class="text_24"
                        text="65.2%"
                      />
                    </normal-component>
                  </flex-component>
                  <flex-component id="flex_8" ref="flex_8" class="flex_8">
                    <normal-component
                      id="normal_14"
                      ref="normal_14"
                      class="normal_14"
                    >
                      <text-component
                        id="text_25"
                        ref="text_25"
                        class="text_25"
                        text="各乡镇宅基地数量对比"
                      />
                      <custom-1 class="custom_1" />
                    </normal-component>
                    <normal-component
                      id="normal_15"
                      ref="normal_15"
                      class="normal_15"
                    >
                      <text-component
                        id="text_26"
                        ref="text_26"
                        class="text_26"
                        text="历年宅基地数量变化趋势"
                      />
                      <custom-2 class="custom_2" />
                    </normal-component>
                  </flex-component>
                  <!-- 高级表格 -->
                  <div id="table_1" class="table_1 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table1List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table1Select"
                      @select-all="table1SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="region"
                        label="行政区域"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="totalCount"
                        label="总宗数"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="totalArea"
                        label="总面积(亩)"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="avgArea"
                        label="户均面积(㎡)"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="density"
                        label="建筑密度"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="150"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table1Total"
                      v-model:page-size="table1PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table1PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Kmldxo" label="布局分析">
              <template v-if="tabs1ActiveName === 'Kmldxo'">
                <normal-component
                  id="normal_16"
                  ref="normal_16"
                  class="normal_16"
                >
                  <flex-component id="flex_9" ref="flex_9" class="flex_9">
                    <normal-component
                      id="normal_17"
                      ref="normal_17"
                      class="normal_17"
                    >
                      <text-component
                        id="text_27"
                        ref="text_27"
                        class="text_27"
                        text="宅基地空间分布"
                      />
                      <map-component
                        id="map_1"
                        class="map_1"
                        ref="map_1"
                        :mapAttribute="map1Mapattribute"
                        :baseLayer="map1BaseLayer"
                      />
                    </normal-component>
                    <normal-component
                      id="normal_18"
                      ref="normal_18"
                      class="normal_18"
                    >
                      <text-component
                        id="text_28"
                        ref="text_28"
                        class="text_28"
                        text="集中与分散占比"
                      />
                      <custom-3 class="custom_3" />
                      <normal-component
                        id="normal_19"
                        ref="normal_19"
                        class="normal_19"
                      >
                        <flex-component
                          id="flex_10"
                          ref="flex_10"
                          class="flex_10"
                        >
                          <normal-component
                            id="normal_20"
                            ref="normal_20"
                            class="normal_20"
                          >
                          </normal-component>
                          <text-component
                            id="text_29"
                            ref="text_29"
                            class="text_29"
                            text="集中区域：68.5%"
                          />
                        </flex-component>
                        <flex-component
                          id="flex_11"
                          ref="flex_11"
                          class="flex_11"
                        >
                          <normal-component
                            id="normal_21"
                            ref="normal_21"
                            class="normal_21"
                          >
                          </normal-component>
                          <text-component
                            id="text_30"
                            ref="text_30"
                            class="text_30"
                            text="分散区域：31.5%"
                          />
                        </flex-component>
                      </normal-component>
                    </normal-component>
                  </flex-component>
                  <normal-component
                    id="normal_22"
                    ref="normal_22"
                    class="normal_22"
                  >
                    <text-component
                      id="text_31"
                      ref="text_31"
                      class="text_31"
                      text="宅基地密度分布热力图"
                    />
                    <map-component
                      id="map_2"
                      class="map_2"
                      ref="map_2"
                      :mapAttribute="map2Mapattribute"
                      :baseLayer="map2BaseLayer"
                    />
                  </normal-component>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Niaffo" label="利用分析">
              <template v-if="tabs1ActiveName === 'Niaffo'">
                <normal-component
                  id="normal_23"
                  ref="normal_23"
                  class="normal_23"
                >
                  <flex-component id="flex_12" ref="flex_12" class="flex_12">
                    <normal-component
                      id="normal_24"
                      ref="normal_24"
                      class="normal_24"
                    >
                      <text-component
                        id="text_32"
                        ref="text_32"
                        class="text_32"
                        text="利用状况占比"
                      />
                      <custom-4 class="custom_4" />
                    </normal-component>
                    <normal-component
                      id="normal_25"
                      ref="normal_25"
                      class="normal_25"
                    >
                      <text-component
                        id="text_33"
                        ref="text_33"
                        class="text_33"
                        text="各乡镇闲置率对比"
                      />
                      <custom-5 class="custom_5" />
                    </normal-component>
                  </flex-component>
                  <normal-component
                    id="normal_26"
                    ref="normal_26"
                    class="normal_26"
                  >
                    <text-component
                      id="text_34"
                      ref="text_34"
                      class="text_34"
                      text="闲置原因分布"
                    />
                    <custom-6 class="custom_6" />
                  </normal-component>
                  <!-- 高级表格 -->
                  <div id="table_2" class="table_2 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table2List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table2Select"
                      @select-all="table2SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="code"
                        label="宅基地编号"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="location"
                        label="所在位置"
                        width=""
                        minWidth="180"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="area"
                        label="面积(㎡)"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="idleYears"
                        label="闲置年限"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="reason"
                        label="闲置原因"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table2CustomData.status.configData"
                            :filterArray="table2CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="150"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="盘活评估"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table2Total"
                      v-model:page-size="table2PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table2PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Klrhgn" label="审批分析">
              <template v-if="tabs1ActiveName === 'Klrhgn'">
                <normal-component
                  id="normal_27"
                  ref="normal_27"
                  class="normal_27"
                >
                  <flex-component id="flex_13" ref="flex_13" class="flex_13">
                    <normal-component
                      id="normal_28"
                      ref="normal_28"
                      class="normal_28"
                    >
                      <text-component
                        id="text_35"
                        ref="text_35"
                        class="text_35"
                        text="审批量趋势"
                      />
                      <custom-7 class="custom_7" />
                    </normal-component>
                    <normal-component
                      id="normal_29"
                      ref="normal_29"
                      class="normal_29"
                    >
                      <text-component
                        id="text_36"
                        ref="text_36"
                        class="text_36"
                        text="各环节办结情况"
                      />
                      <custom-8 class="custom_8" />
                    </normal-component>
                  </flex-component>
                  <normal-component
                    id="normal_30"
                    ref="normal_30"
                    class="normal_30"
                  >
                    <text-component
                      id="text_37"
                      ref="text_37"
                      class="text_37"
                      text="平均办理时长对比"
                    />
                    <custom-9 class="custom_9" />
                  </normal-component>
                  <!-- 高级表格 -->
                  <div id="table_3" class="table_3 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table3List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table3Select"
                      @select-all="table3SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="code"
                        label="申请编号"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="applicant"
                        label="申请人"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="applyDate"
                        label="申请时间"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="currentStep"
                        label="当前环节"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="duration"
                        label="已用时长(天)"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table3CustomData.status.configData"
                            :filterArray="table3CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="150"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table3Total"
                      v-model:page-size="table3PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table3PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Sozbey" label="违规分析">
              <template v-if="tabs1ActiveName === 'Sozbey'">
                <normal-component
                  id="normal_31"
                  ref="normal_31"
                  class="normal_31"
                >
                  <flex-component id="flex_14" ref="flex_14" class="flex_14">
                    <normal-component
                      id="normal_32"
                      ref="normal_32"
                      class="normal_32"
                    >
                      <text-component
                        id="text_38"
                        ref="text_38"
                        class="text_38"
                        text="违规类型占比"
                      />
                      <custom-10 class="custom_10" />
                    </normal-component>
                    <normal-component
                      id="normal_33"
                      ref="normal_33"
                      class="normal_33"
                    >
                      <text-component
                        id="text_39"
                        ref="text_39"
                        class="text_39"
                        text="各乡镇违规案件数对比"
                      />
                      <custom-11 class="custom_11" />
                    </normal-component>
                  </flex-component>
                  <flex-component id="flex_15" ref="flex_15" class="flex_15">
                    <normal-component
                      id="normal_34"
                      ref="normal_34"
                      class="normal_34"
                    >
                      <text-component
                        id="text_40"
                        ref="text_40"
                        class="text_40"
                        text="查处率与整改率趋势"
                      />
                      <custom-12 class="custom_12" />
                    </normal-component>
                    <normal-component
                      id="normal_35"
                      ref="normal_35"
                      class="normal_35"
                    >
                      <text-component
                        id="text_41"
                        ref="text_41"
                        class="text_41"
                        text="违规高发区域分布"
                      />
                      <map-component
                        id="map_3"
                        class="map_3"
                        ref="map_3"
                        :mapAttribute="map3Mapattribute"
                        :baseLayer="map3BaseLayer"
                      />
                    </normal-component>
                  </flex-component>
                  <!-- 高级表格 -->
                  <div id="table_4" class="table_4 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table4List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table4Select"
                      @select-all="table4SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="code"
                        label="案件编号"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="location"
                        label="所在位置"
                        width=""
                        minWidth="180"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="type"
                        label="违规类型"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="findDate"
                        label="发现时间"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="handleDate"
                        label="查处时间"
                        width=""
                        minWidth="120"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="整改状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table4CustomData.status.configData"
                            :filterArray="table4CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="150"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table4Total"
                      v-model:page-size="table4PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table4PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Oyykfc" label="盘活评估">
              <template v-if="tabs1ActiveName === 'Oyykfc'">
                <normal-component
                  id="normal_36"
                  ref="normal_36"
                  class="normal_36"
                >
                  <div id="search_2" class="search_2 search-render-box">
                    <div class="search-item search-item-default">
                      <span class="search-label" style="width: 90px">
                        闲置年限
                      </span>
                      <select-component
                        ref="select_2"
                        id="select_2"
                        class="select_2"
                        style="width: 200px"
                        :compReadonly="false"
                        v-model="modelOption.select_2"
                        :optionItem="select2OptionItemsList"
                      />
                    </div>
                    <div class="search-item search-item-default">
                      <span class="search-label" style="width: 90px">
                        面积范围
                      </span>
                      <select-component
                        ref="select_3"
                        id="select_3"
                        class="select_3"
                        style="width: 200px"
                        :compReadonly="false"
                        v-model="modelOption.select_3"
                        :optionItem="select3OptionItemsList"
                      />
                    </div>
                    <div class="search-item search-item-default">
                      <span class="search-label" style="width: 90px">
                        位置条件
                      </span>
                      <select-component
                        ref="select_4"
                        id="select_4"
                        class="select_4"
                        style="width: 200px"
                        :compReadonly="false"
                        v-model="modelOption.select_4"
                        :optionItem="select4OptionItemsList"
                      />
                    </div>
                    <div class="search-button-box default">
                      <button-component
                        compSize="default"
                        type="primary"
                        icon="Search"
                        buttonText="查询"
                      />
                      <button-component
                        :plain="true"
                        compSize="default"
                        type="default"
                        icon="Refresh"
                        buttonText="重置"
                      />
                    </div>
                  </div>
                  <card-component
                    id="card_3"
                    class="card_3"
                    shadow="always"
                    title="评估模型参数"
                    headerColor="#000"
                    :headerShow="true"
                  >
                    <normal-component
                      id="normal_37"
                      ref="normal_37"
                      class="normal_37"
                    >
                      <!-- 表单组件 -->
                      <web-form-component
                        id="form_1"
                        class="form_1 form-render-box"
                        ref="form_1"
                        :modelOption="modelOption"
                      >
                        <template v-slot="{ formDisabled, formReadonly }">
                          <web-form-item-component
                            ref="input_1"
                            id="input_1"
                            class="input_1"
                            label-width="140px"
                            label="位置权重"
                            prop="input_1"
                            required
                            :formDisabled="formDisabled"
                            :formReadonly="formReadonly"
                            :rules="[
                              {
                                trigger: ['blur', 'change'],
                                message: '请输入位置权重',
                                required: true,
                              },
                            ]"
                          >
                            <template
                              v-slot="{ formItemDisabled, formItemReadonly }"
                            >
                              <input-component
                                :formItemReadonly="formItemReadonly"
                                :formItemDisabled="formItemDisabled"
                                placeholder="请输入0-100"
                                v-model="modelOption.input_1"
                              />
                            </template>
                          </web-form-item-component>
                          <web-form-item-component
                            ref="input_2"
                            id="input_2"
                            class="input_2"
                            label-width="140px"
                            label="面积权重"
                            prop="input_2"
                            required
                            :formDisabled="formDisabled"
                            :formReadonly="formReadonly"
                            :rules="[
                              {
                                trigger: ['blur', 'change'],
                                message: '请输入面积权重',
                                required: true,
                              },
                            ]"
                          >
                            <template
                              v-slot="{ formItemDisabled, formItemReadonly }"
                            >
                              <input-component
                                :formItemReadonly="formItemReadonly"
                                :formItemDisabled="formItemDisabled"
                                placeholder="请输入0-100"
                                v-model="modelOption.input_2"
                              />
                            </template>
                          </web-form-item-component>
                          <web-form-item-component
                            ref="input_3"
                            id="input_3"
                            class="input_3"
                            label-width="140px"
                            label="配套权重"
                            prop="input_3"
                            required
                            :formDisabled="formDisabled"
                            :formReadonly="formReadonly"
                            :rules="[
                              {
                                trigger: ['blur', 'change'],
                                message: '请输入配套权重',
                                required: true,
                              },
                            ]"
                          >
                            <template
                              v-slot="{ formItemDisabled, formItemReadonly }"
                            >
                              <input-component
                                :formItemReadonly="formItemReadonly"
                                :formItemDisabled="formItemDisabled"
                                placeholder="请输入0-100"
                                v-model="modelOption.input_3"
                              />
                            </template>
                          </web-form-item-component>
                        </template>
                      </web-form-component>
                    </normal-component>
                    <template #operateButtonBox>
                      <button-component
                        type="primary"
                        icon=""
                        compSize="default"
                        buttonText="应用参数"
                      />
                      <button-component
                        plain
                        type="primary"
                        icon=""
                        compSize="default"
                        buttonText="重置默认"
                      />
                    </template>
                  </card-component>
                  <!-- 高级表格 -->
                  <div id="table_5" class="table_5 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table5List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table5Select"
                      @select-all="table5SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="450"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="code"
                        label="宅基地编号"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="location"
                        label="所在位置"
                        width=""
                        minWidth="180"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="area"
                        label="面积(㎡)"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="idleYears"
                        label="闲置年限"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="score"
                        label="评估得分"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="level"
                        label="盘活潜力"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table5CustomData.level.configData"
                            :filterArray="table5CustomData.level.filterData"
                            :columnValue="scope.row.level"
                          />
                        </template>
                      </el-table-column>
                      <el-table-column
                        prop="suggestion"
                        label="建议措施"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="150"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看方案"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table5Total"
                      v-model:page-size="table5PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table5PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
          </el-tabs>
        </normal-component>
        <template #operateButtonBox>
          <button-component
            type="primary"
            icon="Download"
            compSize="default"
            buttonText="导出报表"
          />
        </template>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="导出报表"
        confirmButtonText="导出"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="报表类型"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择报表类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择报表类型"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="导出格式"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择导出格式',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_1"
                  :optionItem="radio1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_2"
              id="date_range_picker_2"
              class="date_range_picker_2"
              label-width="140px"
              label="时间范围"
              prop="date_range_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择时间范围',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  startPlaceholder="开始时间"
                  endPlaceholder="结束时间"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="行政区域"
              prop="select_6"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择区域"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./dataAnalysis";
import mixinConfig from "./dataAnalysisConfig";
import Custom12 from "./customChartComponent/Custom12.vue";
import Custom11 from "./customChartComponent/Custom11.vue";
import Custom10 from "./customChartComponent/Custom10.vue";
import Custom9 from "./customChartComponent/Custom9.vue";
import Custom8 from "./customChartComponent/Custom8.vue";
import Custom7 from "./customChartComponent/Custom7.vue";
import Custom6 from "./customChartComponent/Custom6.vue";
import Custom5 from "./customChartComponent/Custom5.vue";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "dataAnalysis",
  components: {
    Custom12,
    Custom11,
    Custom10,
    Custom9,
    Custom8,
    Custom7,
    Custom6,
    Custom5,
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        radio_1: "",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        date_range_picker_2: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
      },
      dialog1Flag: false,
      tabs1ActiveName: "Ojkbdp",
      table5List: [
        {
          area: 185,
          code: "ZJD-DC-001",
          level: "high",
          suggestion: "优先流转利用",
          score: 85,
          idleYears: 3,
          location: "东城乡城东村",
          id: "HIoCye",
        },
        {
          area: 210,
          code: "ZJD-DC-002",
          level: "high",
          suggestion: "集体利用开发",
          score: 82,
          idleYears: 5,
          location: "东城乡城西村",
          id: "HDhYJx",
        },
        {
          area: 195,
          code: "ZJD-XC-003",
          level: "medium",
          suggestion: "复垦整治",
          score: 72,
          idleYears: 2,
          location: "西城乡西关村",
          id: "fcHIon",
        },
        {
          area: 220,
          code: "ZJD-XC-004",
          level: "medium",
          suggestion: "优先流转利用",
          score: 78,
          idleYears: 4,
          location: "西城乡西郊村",
          id: "tsYNwD",
        },
        {
          area: 175,
          code: "ZJD-NC-005",
          level: "high",
          suggestion: "集体利用开发",
          score: 88,
          idleYears: 6,
          location: "南城乡南门村",
          id: "PEYrsV",
        },
        {
          area: 188,
          code: "ZJD-NC-006",
          level: "medium",
          suggestion: "复垦整治",
          score: 75,
          idleYears: 3,
          location: "南城乡南郊村",
          id: "zbsZgV",
        },
        {
          area: 205,
          code: "ZJD-BC-007",
          level: "high",
          suggestion: "优先流转利用",
          score: 80,
          idleYears: 5,
          location: "北城乡北关村",
          id: "esZVHW",
        },
        {
          area: 192,
          code: "ZJD-BC-008",
          level: "low",
          suggestion: "暂缓处理",
          score: 65,
          idleYears: 2,
          location: "北城乡北郊村",
          id: "YWNBsz",
        },
        {
          area: 198,
          code: "ZJD-DC-009",
          level: "medium",
          suggestion: "复垦整治",
          score: 76,
          idleYears: 4,
          location: "东城乡东关村",
          id: "XtRxCn",
        },
        {
          area: 215,
          code: "ZJD-DC-010",
          level: "high",
          suggestion: "集体利用开发",
          score: 90,
          idleYears: 7,
          location: "东城乡东郊村",
          id: "SIGzHd",
        },
      ],
      table5TableRow: {},
      table5PageNumber: 1,
      table5PageSize: 10,
      table5Total: 10,
      table5Selected: [],
      table5SortField: "",
      table5SortType: "",
      table5CustomData: {
        level: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "高",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "medium",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "low",
            },
          ],
        },
      },
      table4List: [
        {
          code: "WG-2024-001",
          type: "超面积建设",
          handleDate: "2024-01-20",
          location: "东城乡城东村",
          findDate: "2024-01-10",
          id: "fuegWL",
          status: "completed",
        },
        {
          code: "WG-2024-002",
          type: "未批先建",
          handleDate: "2024-02-15",
          location: "西城乡西关村",
          findDate: "2024-02-05",
          id: "WJnHFx",
          status: "processing",
        },
        {
          code: "WG-2024-003",
          type: "一户多宅",
          handleDate: "2024-03-01",
          location: "南城乡南门村",
          findDate: "2024-02-20",
          id: "BPcKbl",
          status: "completed",
        },
        {
          code: "WG-2024-004",
          type: "违规转让",
          handleDate: "2024-03-18",
          location: "北城乡北关村",
          findDate: "2024-03-08",
          id: "gzCYEU",
          status: "processing",
        },
        {
          code: "WG-2024-005",
          type: "超面积建设",
          handleDate: "",
          location: "东城乡东关村",
          findDate: "2024-03-25",
          id: "xHCMcV",
          status: "pending",
        },
        {
          code: "WG-2024-006",
          type: "未批先建",
          handleDate: "2024-04-20",
          location: "西城乡西郊村",
          findDate: "2024-04-10",
          id: "GDpmZv",
          status: "completed",
        },
        {
          code: "WG-2024-007",
          type: "一户多宅",
          handleDate: "",
          location: "南城乡南郊村",
          findDate: "2024-04-28",
          id: "lvfrdo",
          status: "pending",
        },
        {
          code: "WG-2024-008",
          type: "违规转让",
          handleDate: "2024-05-22",
          location: "北城乡北郊村",
          findDate: "2024-05-12",
          id: "RQcrJi",
          status: "processing",
        },
      ],
      table4TableRow: {},
      table4PageNumber: 1,
      table4PageSize: 10,
      table4Total: 8,
      table4Selected: [],
      table4SortField: "",
      table4SortType: "",
      table4CustomData: {
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "已整改",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "completed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "整改中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "未整改",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "pending",
            },
          ],
        },
      },
      map3BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map3Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      table3List: [
        {
          code: "SP-2024-001",
          applicant: "张三",
          currentStep: "乡镇初审",
          duration: 45,
          id: "etxsWz",
          applyDate: "2024-01-15",
          status: "overtime",
        },
        {
          code: "SP-2024-002",
          applicant: "李四",
          currentStep: "县级审批",
          duration: 38,
          id: "BdihDk",
          applyDate: "2024-02-20",
          status: "overtime",
        },
        {
          code: "SP-2024-003",
          applicant: "王五",
          currentStep: "实地勘察",
          duration: 28,
          id: "PwOeGU",
          applyDate: "2024-03-10",
          status: "warning",
        },
        {
          code: "SP-2024-004",
          applicant: "赵六",
          currentStep: "公示阶段",
          duration: 25,
          id: "LjzAHh",
          applyDate: "2024-03-25",
          status: "warning",
        },
        {
          code: "SP-2024-005",
          applicant: "孙七",
          currentStep: "乡镇初审",
          duration: 42,
          id: "AuLiYJ",
          applyDate: "2024-04-05",
          status: "overtime",
        },
        {
          code: "SP-2024-006",
          applicant: "周八",
          currentStep: "县级审批",
          duration: 35,
          id: "mYuHgF",
          applyDate: "2024-04-18",
          status: "overtime",
        },
        {
          code: "SP-2024-007",
          applicant: "吴九",
          currentStep: "实地勘察",
          duration: 27,
          id: "xNTmUc",
          applyDate: "2024-05-02",
          status: "warning",
        },
        {
          code: "SP-2024-008",
          applicant: "郑十",
          currentStep: "公示阶段",
          duration: 24,
          id: "YVUIAe",
          applyDate: "2024-05-15",
          status: "warning",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 10,
      table3Total: 8,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      table3CustomData: {
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "超期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "overtime",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "即将超期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "warning",
            },
          ],
        },
      },
      table2List: [
        {
          area: 185,
          reason: "外出务工",
          code: "ZJD-DC-001",
          idleYears: 3,
          location: "东城乡城东村",
          id: "eCaWvf",
          status: "idle",
        },
        {
          area: 210,
          reason: "搬迁安置",
          code: "ZJD-DC-002",
          idleYears: 5,
          location: "东城乡城西村",
          id: "HNmoQF",
          status: "idle",
        },
        {
          area: 195,
          reason: "一户多宅",
          code: "ZJD-XC-003",
          idleYears: 2,
          location: "西城乡西关村",
          id: "bOSkGe",
          status: "partial",
        },
        {
          area: 220,
          reason: "外出务工",
          code: "ZJD-XC-004",
          idleYears: 4,
          location: "西城乡西郊村",
          id: "JtjeAH",
          status: "idle",
        },
        {
          area: 175,
          reason: "搬迁安置",
          code: "ZJD-NC-005",
          idleYears: 6,
          location: "南城乡南门村",
          id: "rcMylu",
          status: "idle",
        },
        {
          area: 188,
          reason: "外出务工",
          code: "ZJD-NC-006",
          idleYears: 3,
          location: "南城乡南郊村",
          id: "dQFnDA",
          status: "partial",
        },
        {
          area: 205,
          reason: "一户多宅",
          code: "ZJD-BC-007",
          idleYears: 5,
          location: "北城乡北关村",
          id: "nJcVRi",
          status: "idle",
        },
        {
          area: 192,
          reason: "搬迁安置",
          code: "ZJD-BC-008",
          idleYears: 2,
          location: "北城乡北郊村",
          id: "wRHlFg",
          status: "partial",
        },
        {
          area: 198,
          reason: "外出务工",
          code: "ZJD-DC-009",
          idleYears: 4,
          location: "东城乡东关村",
          id: "KBYJnI",
          status: "idle",
        },
        {
          area: 215,
          reason: "搬迁安置",
          code: "ZJD-DC-010",
          idleYears: 7,
          location: "东城乡东郊村",
          id: "qOUxMA",
          status: "idle",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 10,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "闲置",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "idle",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "部分闲置",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "partial",
            },
          ],
        },
      },
      map2BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map2Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      table1List: [
        {
          density: "68.2%",
          totalCount: 3256,
          id: "ABXJNH",
          region: "东城乡",
          avgArea: 185,
          totalArea: 2180,
        },
        {
          density: "62.5%",
          totalCount: 2890,
          id: "KzILRy",
          region: "西城乡",
          avgArea: 192,
          totalArea: 1945,
        },
        {
          density: "65.8%",
          totalCount: 3568,
          id: "sfCJQB",
          region: "南城乡",
          avgArea: 178,
          totalArea: 2405,
        },
        {
          density: "63.9%",
          totalCount: 2866,
          id: "VDMLjU",
          region: "北城乡",
          avgArea: 188,
          totalArea: 1926,
        },
        {
          density: "67.5%",
          totalCount: 856,
          id: "TlMkSR",
          region: "东城乡-城东村",
          avgArea: 182,
          totalArea: 575,
        },
        {
          density: "68.8%",
          totalCount: 782,
          id: "kpSlHz",
          region: "东城乡-城西村",
          avgArea: 189,
          totalArea: 526,
        },
        {
          density: "61.2%",
          totalCount: 695,
          id: "sVJYZI",
          region: "西城乡-西关村",
          avgArea: 195,
          totalArea: 468,
        },
        {
          density: "63.6%",
          totalCount: 758,
          id: "QneEwu",
          region: "西城乡-西郊村",
          avgArea: 187,
          totalArea: 510,
        },
        {
          density: "66.3%",
          totalCount: 925,
          id: "csDHSg",
          region: "南城乡-南门村",
          avgArea: 176,
          totalArea: 623,
        },
        {
          density: "65.1%",
          totalCount: 868,
          id: "efrACz",
          region: "南城乡-南郊村",
          avgArea: 180,
          totalArea: 584,
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 10,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
  },
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},

    table3Select(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3SelectAll(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3Mounted() {},

    table4Select(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4SelectAll(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4Mounted() {},

    table5Select(eventParam) {
      this.table5Selected.length = 0;
      eventParam.forEach((item) => {
        this.table5Selected.push(item);
      });
    },

    table5SelectAll(eventParam) {
      this.table5Selected.length = 0;
      eventParam.forEach((item) => {
        this.table5Selected.push(item);
      });
    },

    table5Mounted() {},
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_16 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_42 {
        margin: 0px 0px 20px 0px;
        overflow-x: hidden;
        color: #303133;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_43 {
        margin: 0px 0px 20px 0px;
        color: #606266;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;
      }
    }
    .flex_1 {
      margin: 0px 0px 20px 0px;
      flex-wrap: wrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_3 {
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        box-sizing: border-box;
        min-width: 18%;
        .flex_2 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .image_1 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
        }
        .text_3 {
          font-size: 28px;
          box-sizing: border-box;
          color: #409eff;
          font-weight: bold;
          display: flex;
        }
        .text_4 {
          margin: 0px 0px 0px 10px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
      .normal_4 {
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        box-sizing: border-box;
        min-width: 18%;
        .flex_3 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .image_2 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .text_5 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
        }
        .text_6 {
          font-size: 28px;
          box-sizing: border-box;
          color: #67c23a;
          font-weight: bold;
          display: flex;
        }
        .text_7 {
          margin: 0px 0px 0px 10px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
      .normal_5 {
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #fff7f0, #ffefe6);
        box-sizing: border-box;
        min-width: 18%;
        .flex_4 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .image_3 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .text_8 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
        }
        .text_9 {
          font-size: 28px;
          box-sizing: border-box;
          color: #e6a23c;
          font-weight: bold;
          display: flex;
        }
        .text_10 {
          margin: 0px 0px 0px 10px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
      .normal_6 {
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #fef2f2, #fee6e6);
        box-sizing: border-box;
        min-width: 18%;
        .flex_5 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .image_4 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .text_11 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
        }
        .text_12 {
          font-size: 28px;
          box-sizing: border-box;
          color: #f56c6c;
          font-weight: bold;
          display: flex;
        }
        .text_13 {
          margin: 0px 0px 0px 10px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
      .normal_7 {
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        box-sizing: border-box;
        min-width: 18%;
        .flex_6 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .image_5 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .text_14 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
        }
        .text_15 {
          font-size: 28px;
          box-sizing: border-box;
          color: #909399;
          font-weight: bold;
          display: flex;
        }
        .text_16 {
          margin: 0px 0px 0px 10px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .card_2 {
      min-height: 600px;
      box-sizing: border-box;
      height: calc(100% - 280px);
      .normal_8 {
        overflow-x: auto;
        box-sizing: border-box;
        overflow-y: auto;
        overflow: auto;
        height: 100%;
        .tabs_1 {
          box-sizing: border-box;
          .normal_9 {
            padding: 20px;
            box-sizing: border-box;
            .search_1 {
              padding: 15px 15px 0px 0px;
              background-color: #fff;
              margin: 0px 0px 20px 0px;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 20px;
              :deep(.date_range_picker_1) {
                box-sizing: border-box;
              }
              .select_1 {
                box-sizing: border-box;
              }
            }
            .flex_7 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_10 {
                padding: 15px;
                border-radius: 8px;
                flex: 1;
                background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
                box-sizing: border-box;
                min-width: 22%;
                .text_17 {
                  margin: 0px 0px 10px 0px;
                  color: #606266;
                  display: block;
                  font-size: 14px;
                  box-sizing: border-box;
                  margin-bottom: 10px;
                }
                .text_18 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #409eff;
                  font-weight: bold;
                  display: flex;
                }
              }
              .normal_11 {
                padding: 15px;
                border-radius: 8px;
                flex: 1;
                background: linear-gradient(to bottom, #f4fef2, #e7feee);
                box-sizing: border-box;
                min-width: 22%;
                .text_19 {
                  margin: 0px 0px 10px 0px;
                  color: #606266;
                  display: block;
                  font-size: 14px;
                  box-sizing: border-box;
                  margin-bottom: 10px;
                }
                .text_20 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #67c23a;
                  font-weight: bold;
                  display: flex;
                }
              }
              .normal_12 {
                padding: 15px;
                border-radius: 8px;
                flex: 1;
                background: linear-gradient(to bottom, #fff7f0, #ffefe6);
                box-sizing: border-box;
                min-width: 22%;
                .text_21 {
                  margin: 0px 0px 10px 0px;
                  color: #606266;
                  display: block;
                  font-size: 14px;
                  box-sizing: border-box;
                  margin-bottom: 10px;
                }
                .text_22 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #e6a23c;
                  font-weight: bold;
                  display: flex;
                }
              }
              .normal_13 {
                padding: 15px;
                border-radius: 8px;
                flex: 1;
                background: linear-gradient(to bottom, #f6f6ff, #ededff);
                box-sizing: border-box;
                min-width: 22%;
                .text_23 {
                  margin: 0px 0px 10px 0px;
                  color: #606266;
                  display: block;
                  font-size: 14px;
                  box-sizing: border-box;
                  margin-bottom: 10px;
                }
                .text_24 {
                  font-size: 24px;
                  box-sizing: border-box;
                  color: #909399;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
            .flex_8 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_14 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_25 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_1 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
              .normal_15 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_26 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_2 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
            }
            .table_1 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_16 {
            padding: 20px;
            box-sizing: border-box;
            .flex_9 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_17 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 2;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 60%;
                .text_27 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .map_1 {
                  width: 100%;
                  box-sizing: border-box;
                  position: relative;
                  height: 450px;
                }
              }
              .normal_18 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 35%;
                .text_28 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_3 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
                .normal_19 {
                  margin: 20px 0px 0px 0px;
                  box-sizing: border-box;
                  margin-top: 20px;
                  .flex_10 {
                    margin: 0px 0px 10px 0px;
                    align-items: center;
                    flex-wrap: nowrap;
                    display: flex;
                    box-sizing: border-box;
                    margin-bottom: 10px;
                    justify-content: flex-start;
                    .normal_20 {
                      margin-right: 10px;
                      margin: 0px 10px 0px 0px;
                      border-radius: 2px;
                      background: #409eff;
                      width: 16px;
                      box-sizing: border-box;
                      height: 16px;
                    }
                    .text_29 {
                      font-size: 14px;
                      box-sizing: border-box;
                      color: #606266;
                      display: flex;
                    }
                  }
                  .flex_11 {
                    box-sizing: border-box;
                    align-items: center;
                    flex-wrap: nowrap;
                    justify-content: flex-start;
                    display: flex;
                    .normal_21 {
                      margin-right: 10px;
                      margin: 0px 10px 0px 0px;
                      border-radius: 2px;
                      background: #67c23a;
                      width: 16px;
                      box-sizing: border-box;
                      height: 16px;
                    }
                    .text_30 {
                      font-size: 14px;
                      box-sizing: border-box;
                      color: #606266;
                      display: flex;
                    }
                  }
                }
              }
            }
            .normal_22 {
              border: 1px solid #dcdfe6;
              padding: 20px;
              box-sizing: border-box;
              border-radius: 8px;
              background: #ffffff;
              .text_31 {
                margin: 0px 0px 15px 0px;
                color: #333333;
                display: block;
                box-sizing: border-box;
                font-size: 16px;
                margin-bottom: 15px;
                font-weight: bold;
              }
              .map_2 {
                width: 100%;
                box-sizing: border-box;
                position: relative;
                height: 400px;
              }
            }
          }
          .normal_23 {
            padding: 20px;
            box-sizing: border-box;
            .flex_12 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_24 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_32 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_4 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
              .normal_25 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_33 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_5 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
            }
            .normal_26 {
              border: 1px solid #dcdfe6;
              padding: 20px;
              margin: 0px 0px 20px 0px;
              border-radius: 8px;
              background: #ffffff;
              box-sizing: border-box;
              margin-bottom: 20px;
              .text_34 {
                margin: 0px 0px 15px 0px;
                color: #333333;
                display: block;
                box-sizing: border-box;
                font-size: 16px;
                margin-bottom: 15px;
                font-weight: bold;
              }
              .custom_6 {
                width: 100%;
                box-sizing: border-box;
                height: 300px;
              }
            }
            .table_2 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_27 {
            padding: 20px;
            box-sizing: border-box;
            .flex_13 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_28 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_35 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_7 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
              .normal_29 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_36 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_8 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
            }
            .normal_30 {
              border: 1px solid #dcdfe6;
              padding: 20px;
              margin: 0px 0px 20px 0px;
              border-radius: 8px;
              background: #ffffff;
              box-sizing: border-box;
              margin-bottom: 20px;
              .text_37 {
                margin: 0px 0px 15px 0px;
                color: #333333;
                display: block;
                box-sizing: border-box;
                font-size: 16px;
                margin-bottom: 15px;
                font-weight: bold;
              }
              .custom_9 {
                width: 100%;
                box-sizing: border-box;
                height: 300px;
              }
            }
            .table_3 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_31 {
            padding: 20px;
            box-sizing: border-box;
            .flex_14 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_32 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_38 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_10 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
              .normal_33 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_39 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_11 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
            }
            .flex_15 {
              margin: 0px 0px 20px 0px;
              flex-wrap: wrap;
              display: flex;
              gap: 20px;
              box-sizing: border-box;
              margin-bottom: 20px;
              justify-content: flex-start;
              .normal_34 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_40 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .custom_12 {
                  width: 100%;
                  box-sizing: border-box;
                  height: 300px;
                }
              }
              .normal_35 {
                border: 1px solid #dcdfe6;
                padding: 20px;
                border-radius: 8px;
                flex: 1;
                background: #ffffff;
                box-sizing: border-box;
                min-width: 48%;
                .text_41 {
                  margin: 0px 0px 15px 0px;
                  color: #333333;
                  display: block;
                  box-sizing: border-box;
                  font-size: 16px;
                  margin-bottom: 15px;
                  font-weight: bold;
                }
                .map_3 {
                  width: 100%;
                  box-sizing: border-box;
                  position: relative;
                  height: 300px;
                }
              }
            }
            .table_4 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_36 {
            padding: 20px;
            box-sizing: border-box;
            .search_2 {
              padding: 15px 15px 0px 0px;
              background-color: #fff;
              margin: 0px 0px 20px 0px;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 20px;
              .select_2 {
                box-sizing: border-box;
              }
              .select_3 {
                box-sizing: border-box;
              }
              .select_4 {
                box-sizing: border-box;
              }
            }
            .card_3 {
              margin: 0px 0px 20px 0px;
              box-sizing: border-box;
              margin-bottom: 20px;
              .normal_37 {
                box-sizing: border-box;
                .form_1 {
                  box-sizing: border-box;
                  .input_1 {
                    width: 33.3333%;
                    box-sizing: border-box;
                  }
                  .input_2 {
                    width: 33.3333%;
                    box-sizing: border-box;
                  }
                  .input_3 {
                    width: 33.3333%;
                    box-sizing: border-box;
                  }
                }
              }
            }
            .table_5 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_range_picker_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
